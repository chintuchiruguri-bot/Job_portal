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
  Card,
  CardContent,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemButton,
  Badge,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  AvatarGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Send,
  Search,
  MoreVert,
  AttachFile,
  Image,
  InsertEmoticon,
  Close,
  Archive,
  Delete,
  Star,
  StarBorder,
  Reply,
  Forward,
  VideoCall,
  Phone,
  Info,
  Edit,
  Check,
  CheckCircle,
  Circle,
  Refresh,
  FilterList,
  Sort,
  Inbox as InboxIcon,
  Drafts,
  Label,
  People,
  Person,
  PersonAdd,
  Settings,
  NotificationsActive,
  Download,
  Link as LinkIcon,
} from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';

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

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const ConversationList = styled(Paper)(({ theme }) => ({
  height: 'calc(100vh - 280px)',
  overflowY: 'auto',
  borderRadius: '16px',
  '&::-webkit-scrollbar': {
    width: '8px',
  },
  '&::-webkit-scrollbar-track': {
    background: alpha(theme.palette.primary.main, 0.05),
  },
  '&::-webkit-scrollbar-thumb': {
    background: alpha(theme.palette.primary.main, 0.3),
    borderRadius: '4px',
  },
}));

const MessageArea = styled(Paper)(({ theme }) => ({
  height: 'calc(100vh - 280px)',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '16px',
  overflow: 'hidden',
}));

const MessagesContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: 'auto',
  padding: theme.spacing(2),
  '&::-webkit-scrollbar': {
    width: '8px',
  },
  '&::-webkit-scrollbar-track': {
    background: alpha(theme.palette.primary.main, 0.05),
  },
  '&::-webkit-scrollbar-thumb': {
    background: alpha(theme.palette.primary.main, 0.3),
    borderRadius: '4px',
  },
}));

const MessageBubble = styled(Box)(({ theme, isSent }) => ({
  maxWidth: '70%',
  padding: theme.spacing(1.5, 2),
  borderRadius: '16px',
  backgroundColor: isSent 
    ? theme.palette.primary.main 
    : alpha(theme.palette.text.primary, 0.05),
  color: isSent ? '#fff' : theme.palette.text.primary,
  marginBottom: theme.spacing(1),
  alignSelf: isSent ? 'flex-end' : 'flex-start',
  animation: `${fadeIn} 0.3s ease-out`,
}));

const ConversationItem = styled(ListItemButton)(({ theme, selected }) => ({
  borderRadius: '12px',
  marginBottom: theme.spacing(1),
  padding: theme.spacing(1.5),
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
  },
}));

const Inbox = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, unread, starred, archived
  const [anchorEl, setAnchorEl] = useState(null);
  const [composeDialog, setComposeDialog] = useState(false);

  // Mock Conversations Data
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: 'SJ',
      role: 'Frontend Developer',
      lastMessage: 'Thank you for the opportunity! Looking forward to the next steps.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      unread: 2,
      starred: true,
      online: true,
      messages: [
        {
          id: 1,
          text: 'Hi Sarah! Thanks for applying to the Frontend Developer position.',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          read: true,
        },
        {
          id: 2,
          text: 'Thank you! I\'m very excited about this opportunity.',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 55),
          read: true,
        },
        {
          id: 3,
          text: 'We\'d like to schedule a technical interview with you next week. Are you available?',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          read: true,
        },
        {
          id: 4,
          text: 'Yes, I\'m available! Tuesday or Wednesday would work best for me.',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 20),
          read: true,
        },
        {
          id: 5,
          text: 'Thank you for the opportunity! Looking forward to the next steps.',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 15),
          read: false,
        },
      ],
    },
    {
      id: 2,
      name: 'Michael Chen',
      avatar: 'MC',
      role: 'Product Manager',
      lastMessage: 'I have a few questions about the role requirements.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      unread: 1,
      starred: false,
      online: true,
      messages: [
        {
          id: 1,
          text: 'Hello Michael! Thank you for your interest in the Product Manager position.',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 120),
          read: true,
        },
        {
          id: 2,
          text: 'I have a few questions about the role requirements.',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 45),
          read: false,
        },
      ],
    },
    {
      id: 3,
      name: 'Emily Davis',
      avatar: 'ED',
      role: 'UX Designer',
      lastMessage: 'Here\'s my portfolio link as requested.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      unread: 0,
      starred: true,
      online: false,
      messages: [
        {
          id: 1,
          text: 'Hi Emily! We loved your application. Could you share your portfolio?',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
          read: true,
        },
        {
          id: 2,
          text: 'Here\'s my portfolio link as requested.',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
          read: true,
        },
      ],
    },
    {
      id: 4,
      name: 'James Wilson',
      avatar: 'JW',
      role: 'Data Scientist',
      lastMessage: 'Could we schedule a call to discuss the position?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
      unread: 0,
      starred: false,
      online: false,
      messages: [
        {
          id: 1,
          text: 'Hello James! Thanks for applying to our Data Scientist role.',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
          read: true,
        },
        {
          id: 2,
          text: 'Could we schedule a call to discuss the position?',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
          read: true,
        },
      ],
    },
    {
      id: 5,
      name: 'Olivia Martinez',
      avatar: 'OM',
      role: 'Marketing Manager',
      lastMessage: 'What are the next steps in the interview process?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
      unread: 0,
      starred: false,
      online: true,
      messages: [
        {
          id: 1,
          text: 'Hi Olivia! Great to connect with you.',
          sent: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
          read: true,
        },
        {
          id: 2,
          text: 'What are the next steps in the interview process?',
          sent: false,
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
          read: true,
        },
      ],
    },
  ]);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      if (conversations.length > 0) {
        setSelectedConversation(conversations[0]);
      }
    }, 1000);
  }, []);

  const handleSendMessage = () => {
    if (messageText.trim() && selectedConversation) {
      const newMessage = {
        id: selectedConversation.messages.length + 1,
        text: messageText,
        sent: true,
        timestamp: new Date(),
        read: false,
      };

      const updatedConversations = conversations.map((conv) => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: messageText,
            timestamp: new Date(),
          };
        }
        return conv;
      });

      setConversations(updatedConversations);
      setSelectedConversation({
        ...selectedConversation,
        messages: [...selectedConversation.messages, newMessage],
      });
      setMessageText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleStarConversation = (id) => {
    const updatedConversations = conversations.map((conv) =>
      conv.id === id ? { ...conv, starred: !conv.starred } : conv
    );
    setConversations(updatedConversations);
    if (selectedConversation && selectedConversation.id === id) {
      setSelectedConversation({ ...selectedConversation, starred: !selectedConversation.starred });
    }
  };

  const filteredConversations = conversations.filter((conv) => {
    if (filterType === 'unread' && conv.unread === 0) return false;
    if (filterType === 'starred' && !conv.starred) return false;
    if (searchQuery && !conv.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unread, 0);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={60} />
          <Typography variant="h6" color="text.secondary">
            Loading Messages...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Typography color="text.primary">Messages</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                Messages
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up!'}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                startIcon={<Edit />}
                onClick={() => setComposeDialog(true)}
                sx={{
                  bgcolor: '#fff',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                }}
              >
                New Message
              </Button>
              <IconButton
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                }}
              >
                <Settings />
              </IconButton>
            </Stack>
          </Stack>
        </HeaderCard>

        {/* Main Content */}
        <Grid container spacing={2}>
          {/* Conversations List */}
          <Grid item xs={12} md={4}>
            <ConversationList>
              {/* Search and Filter */}
              <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <TextField
                  fullWidth
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 2 }}
                />
                <Stack direction="row" spacing={1}>
                  <Chip
                    label="All"
                    onClick={() => setFilterType('all')}
                    color={filterType === 'all' ? 'primary' : 'default'}
                    size="small"
                  />
                  <Chip
                    label={`Unread (${conversations.filter(c => c.unread > 0).length})`}
                    onClick={() => setFilterType('unread')}
                    color={filterType === 'unread' ? 'primary' : 'default'}
                    size="small"
                  />
                  <Chip
                    label="Starred"
                    onClick={() => setFilterType('starred')}
                    color={filterType === 'starred' ? 'primary' : 'default'}
                    size="small"
                  />
                </Stack>
              </Box>

              {/* Conversation Items */}
              <List sx={{ p: 1 }}>
                {filteredConversations.map((conversation) => (
                  <ConversationItem
                    key={conversation.id}
                    selected={selectedConversation?.id === conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                  >
                    <ListItemAvatar>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        variant="dot"
                        sx={{
                          '& .MuiBadge-badge': {
                            backgroundColor: conversation.online ? '#44b700' : '#bdbdbd',
                            color: conversation.online ? '#44b700' : '#bdbdbd',
                            boxShadow: '0 0 0 2px #fff',
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            bgcolor: alpha('#667eea', 0.1),
                            color: '#667eea',
                            fontWeight: 700,
                          }}
                        >
                          {conversation.avatar}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {conversation.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatDistanceToNow(conversation.timestamp, { addSuffix: true })}
                          </Typography>
                        </Stack>
                      }
                      secondary={
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              flex: 1,
                              fontWeight: conversation.unread > 0 ? 600 : 400,
                            }}
                          >
                            {conversation.lastMessage}
                          </Typography>
                          {conversation.unread > 0 && (
                            <Chip
                              label={conversation.unread}
                              size="small"
                              color="primary"
                              sx={{ height: 20, minWidth: 20, fontSize: '0.7rem' }}
                            />
                          )}
                        </Stack>
                      }
                    />
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStarConversation(conversation.id);
                      }}
                    >
                      {conversation.starred ? (
                        <Star sx={{ fontSize: 20, color: '#ffc107' }} />
                      ) : (
                        <StarBorder sx={{ fontSize: 20 }} />
                      )}
                    </IconButton>
                  </ConversationItem>
                ))}
              </List>
            </ConversationList>
          </Grid>

          {/* Message Area */}
          <Grid item xs={12} md={8}>
            {selectedConversation ? (
              <MessageArea>
                {/* Message Header */}
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    bgcolor: alpha('#667eea', 0.02),
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        variant="dot"
                        sx={{
                          '& .MuiBadge-badge': {
                            backgroundColor: selectedConversation.online ? '#44b700' : '#bdbdbd',
                            color: selectedConversation.online ? '#44b700' : '#bdbdbd',
                            boxShadow: '0 0 0 2px #fff',
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: alpha('#667eea', 0.1),
                            color: '#667eea',
                            fontWeight: 700,
                          }}
                        >
                          {selectedConversation.avatar}
                        </Avatar>
                      </Badge>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {selectedConversation.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {selectedConversation.role} • {selectedConversation.online ? 'Online' : 'Offline'}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <Tooltip title="Video Call">
                        <IconButton>
                          <VideoCall />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Phone Call">
                        <IconButton>
                          <Phone />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Info">
                        <IconButton>
                          <Info />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="More">
                        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                          <MoreVert />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Stack>
                </Box>

                {/* Messages */}
                <MessagesContainer>
                  <Stack spacing={2}>
                    {selectedConversation.messages.map((message) => (
                      <Box
                        key={message.id}
                        sx={{
                          display: 'flex',
                          justifyContent: message.sent ? 'flex-end' : 'flex-start',
                        }}
                      >
                        <Stack spacing={0.5} alignItems={message.sent ? 'flex-end' : 'flex-start'}>
                          <MessageBubble isSent={message.sent}>
                            <Typography variant="body2">{message.text}</Typography>
                          </MessageBubble>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="caption" color="text.secondary">
                              {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                            </Typography>
                            {message.sent && (
                              <Check sx={{ fontSize: 14, color: message.read ? 'primary.main' : 'text.secondary' }} />
                            )}
                          </Stack>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </MessagesContainer>

                {/* Message Input */}
                <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Stack direction="row" spacing={1} alignItems="flex-end">
                    <IconButton size="small">
                      <AttachFile />
                    </IconButton>
                    <IconButton size="small">
                      <Image />
                    </IconButton>
                    <TextField
                      fullWidth
                      multiline
                      maxRows={4}
                      placeholder="Type a message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '20px',
                        },
                      }}
                    />
                    <IconButton size="small">
                      <InsertEmoticon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      onClick={handleSendMessage}
                      disabled={!messageText.trim()}
                      sx={{
                        bgcolor: 'primary.main',
                        color: '#fff',
                        '&:hover': { bgcolor: 'primary.dark' },
                        '&:disabled': { bgcolor: 'action.disabledBackground' },
                      }}
                    >
                      <Send />
                    </IconButton>
                  </Stack>
                </Box>
              </MessageArea>
            ) : (
              <MessageArea>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                  }}
                >
                  <InboxIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    Select a conversation to start messaging
                  </Typography>
                </Box>
              </MessageArea>
            )}
          </Grid>
        </Grid>

        {/* More Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>
            <Archive sx={{ mr: 1 }} /> Archive
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            <Delete sx={{ mr: 1 }} /> Delete
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            <NotificationsActive sx={{ mr: 1 }} /> Mute
          </MenuItem>
        </Menu>

        {/* Compose Dialog */}
        <Dialog
          open={composeDialog}
          onClose={() => setComposeDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                New Message
              </Typography>
              <IconButton onClick={() => setComposeDialog(false)}>
                <Close />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                label="To"
                placeholder="Search candidates..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                multiline
                rows={6}
                label="Message"
                placeholder="Type your message here..."
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setComposeDialog(false)}>Cancel</Button>
            <Button variant="contained" startIcon={<Send />}>
              Send
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </PageContainer>
  );
};

export default Inbox;