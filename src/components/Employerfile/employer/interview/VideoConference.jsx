// ================================================================
// VIDEO CONFERENCE COMPONENT
// Full-featured video conferencing for interviews
// Features: Video/Audio, Screen Share, Chat, Recording, Controls
// ================================================================

import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Stack,
  Grid,
  Avatar,
  Badge,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  Button,
  Tooltip,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Alert,
  LinearProgress,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Slider,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Videocam as VideoOnIcon,
  VideocamOff as VideoOffIcon,
  Mic as MicOnIcon,
  MicOff as MicOffIcon,
  ScreenShare as ScreenShareIcon,
  StopScreenShare as StopScreenShareIcon,
  CallEnd as EndCallIcon,
  Chat as ChatIcon,
  People as PeopleIcon,
  MoreVert as MoreIcon,
  Settings as SettingsIcon,
  FiberManualRecord as RecordIcon,
  Stop as StopIcon,
  PanTool as HandRaiseIcon,
  EmojiEmotions as ReactionIcon,
  Fullscreen as FullscreenIcon,
  FullscreenExit as ExitFullscreenIcon,
  VolumeUp as VolumeIcon,
  VolumeOff as MuteIcon,
  Close as CloseIcon,
  Send as SendIcon,
  Image as ImageIcon,
  AttachFile as AttachIcon,
  ThumbUp as ThumbUpIcon,
  Favorite as HeartIcon,
  EmojiEvents as TrophyIcon,
  Celebration as CelebrationIcon,
  Security as SecurityIcon,
  PersonAdd as AddPersonIcon,
  ContentCopy as CopyIcon,
  Info as InfoIcon,
  GridView as GridIcon,
  ViewAgenda as SpeakerIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8c9eff',
      dark: '#5568d3',
    },
    secondary: {
      main: '#764ba2',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Animations
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const wave = keyframes`
  0% { transform: rotate(0deg); }
  10% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  30% { transform: rotate(14deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
`;

// Styled Components
const VideoContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  backgroundColor: '#1a1a1a',
  borderRadius: 16,
  overflow: 'hidden',
  '& video': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
}));

const ParticipantVideo = styled(Box)(({ theme, speaking }) => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  backgroundColor: '#2a2a2a',
  borderRadius: 12,
  overflow: 'hidden',
  border: speaking ? `3px solid ${theme.palette.success.main}` : 'none',
  transition: 'border 0.3s ease',
}));

const ControlButton = styled(IconButton)(({ theme, active }) => ({
  width: 56,
  height: 56,
  backgroundColor: active ? theme.palette.error.main : 'rgba(255, 255, 255, 0.1)',
  color: 'white',
  backdropFilter: 'blur(10px)',
  '&:hover': {
    backgroundColor: active ? theme.palette.error.dark : 'rgba(255, 255, 255, 0.2)',
  },
  transition: 'all 0.3s ease',
}));

const ChatMessage = styled(Box)(({ theme, isOwn }) => ({
  padding: theme.spacing(1.5),
  borderRadius: 12,
  backgroundColor: isOwn ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1),
  color: isOwn ? 'white' : theme.palette.text.primary,
  maxWidth: '70%',
  alignSelf: isOwn ? 'flex-end' : 'flex-start',
  wordBreak: 'break-word',
}));

const VideoConference = ({ 
  meetingId,
  participantName = 'You',
  onEndCall,
}) => {
  // Video/Audio Refs
  const localVideoRef = useRef(null);
  const screenShareRef = useRef(null);

  // State
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // UI State
  const [chatOpen, setChatOpen] = useState(false);
  const [participantsOpen, setParticipantsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [moreMenuAnchor, setMoreMenuAnchor] = useState(null);
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' or 'speaker'
  
  // Chat State
  const [messages, setMessages] = useState([
    { id: 1, sender: 'System', text: 'Interview started', time: new Date(), isSystem: true },
  ]);
  const [newMessage, setNewMessage] = useState('');
  
  // Participants State
  const [participants, setParticipants] = useState([
    { 
      id: 1, 
      name: participantName, 
      role: 'Candidate',
      isLocal: true,
      videoOn: true, 
      audioOn: true,
      handRaised: false,
      speaking: false,
    },
    { 
      id: 2, 
      name: 'Sarah Johnson', 
      role: 'Technical Lead',
      isLocal: false,
      videoOn: true, 
      audioOn: true,
      handRaised: false,
      speaking: false,
    },
    { 
      id: 3, 
      name: 'Mike Chen', 
      role: 'HR Manager',
      isLocal: false,
      videoOn: true, 
      audioOn: false,
      handRaised: false,
      speaking: false,
    },
  ]);

  // Settings State
  const [volume, setVolume] = useState(80);
  const [videoQuality, setVideoQuality] = useState('HD');
  const [audioDevice, setAudioDevice] = useState('default');
  const [videoDevice, setVideoDevice] = useState('default');

  // Recording timer
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Handlers
  const handleToggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    setParticipants(prev => prev.map(p => 
      p.isLocal ? { ...p, videoOn: !isVideoOn } : p
    ));
  };

  const handleToggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    setParticipants(prev => prev.map(p => 
      p.isLocal ? { ...p, audioOn: !isAudioOn } : p
    ));
  };

  const handleToggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
  };

  const handleToggleRecording = () => {
    if (!isRecording) {
      setRecordingTime(0);
    }
    setIsRecording(!isRecording);
  };

  const handleRaiseHand = () => {
    setIsHandRaised(!isHandRaised);
    setParticipants(prev => prev.map(p => 
      p.isLocal ? { ...p, handRaised: !isHandRaised } : p
    ));
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: participantName,
        text: newMessage,
        time: new Date(),
        isOwn: true,
      }]);
      setNewMessage('');
    }
  };

  const handleSendReaction = (reaction) => {
    // In real app, this would broadcast to all participants
    console.log('Reaction sent:', reaction);
  };

  const handleEndCall = () => {
    if (onEndCall) onEndCall();
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const copyMeetingLink = () => {
    const link = `https://interview.example.com/meet/${meetingId}`;
    navigator.clipboard.writeText(link);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#0f0f0f' }}>
        {/* Top Bar */}
        <Paper
          sx={{
            p: 2,
            bgcolor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            borderRadius: 0,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <SecurityIcon sx={{ color: 'success.main' }} />
              <Box>
                <Typography variant="h6" fontWeight={700} color="white">
                  Technical Interview
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="caption" color="grey.400">
                    Meeting ID: {meetingId}
                  </Typography>
                  <IconButton size="small" onClick={copyMeetingLink}>
                    <CopyIcon sx={{ fontSize: 14, color: 'grey.400' }} />
                  </IconButton>
                </Stack>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              {isRecording && (
                <Chip
                  icon={<RecordIcon sx={{ animation: `${pulse} 1.5s infinite` }} />}
                  label={formatTime(recordingTime)}
                  color="error"
                  variant="filled"
                />
              )}
              <Typography variant="body2" color="grey.400">
                {participants.length} Participants
              </Typography>
              <IconButton onClick={handleToggleFullscreen}>
                {isFullscreen ? <ExitFullscreenIcon sx={{ color: 'white' }} /> : <FullscreenIcon sx={{ color: 'white' }} />}
              </IconButton>
            </Stack>
          </Stack>
        </Paper>

        {/* Video Grid */}
        <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
          <Grid container spacing={2} sx={{ height: '100%' }}>
            {layoutMode === 'grid' ? (
              // Grid Layout
              participants.map((participant) => (
                <Grid 
                  item 
                  xs={12} 
                  sm={participants.length > 2 ? 6 : 12} 
                  md={participants.length > 4 ? 4 : participants.length > 2 ? 6 : 12}
                  key={participant.id}
                >
                  <ParticipantVideo speaking={participant.speaking}>
                    {participant.videoOn ? (
                      <VideoContainer ref={participant.isLocal ? localVideoRef : null}>
                        {/* Video element would go here */}
                        <Box 
                          sx={{ 
                            width: '100%', 
                            height: '100%', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          }}
                        >
                          <Avatar 
                            sx={{ 
                              width: 120, 
                              height: 120,
                              fontSize: '3rem',
                              bgcolor: 'white',
                              color: 'primary.main',
                            }}
                          >
                            {participant.name.charAt(0)}
                          </Avatar>
                        </Box>
                      </VideoContainer>
                    ) : (
                      <Box 
                        sx={{ 
                          width: '100%', 
                          height: '100%', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          bgcolor: '#2a2a2a',
                        }}
                      >
                        <Avatar sx={{ width: 80, height: 80, fontSize: '2rem' }}>
                          {participant.name.charAt(0)}
                        </Avatar>
                      </Box>
                    )}

                    {/* Participant Info Overlay */}
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 12,
                        left: 12,
                        right: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Chip
                        label={participant.name}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(0, 0, 0, 0.7)',
                          color: 'white',
                          backdropFilter: 'blur(10px)',
                          fontWeight: 600,
                        }}
                      />
                      <Stack direction="row" spacing={0.5}>
                        {!participant.audioOn && (
                          <Chip
                            icon={<MicOffIcon sx={{ fontSize: 14 }} />}
                            size="small"
                            sx={{ bgcolor: 'rgba(239, 68, 68, 0.9)', color: 'white', height: 24 }}
                          />
                        )}
                        {participant.handRaised && (
                          <Chip
                            icon={<HandRaiseIcon sx={{ fontSize: 14, animation: `${wave} 2s infinite` }} />}
                            size="small"
                            sx={{ bgcolor: 'rgba(245, 158, 11, 0.9)', color: 'white', height: 24 }}
                          />
                        )}
                      </Stack>
                    </Box>

                    {/* Speaking Indicator */}
                    {participant.speaking && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          display: 'flex',
                          gap: 0.5,
                        }}
                      >
                        {[1, 2, 3].map((i) => (
                          <Box
                            key={i}
                            sx={{
                              width: 4,
                              height: 16,
                              bgcolor: 'success.main',
                              borderRadius: 2,
                              animation: `${pulse} 1s infinite`,
                              animationDelay: `${i * 0.2}s`,
                            }}
                          />
                        ))}
                      </Box>
                    )}
                  </ParticipantVideo>
                </Grid>
              ))
            ) : (
              // Speaker Layout
              <Grid item xs={12}>
                <ParticipantVideo>
                  {/* Main speaker video */}
                  <VideoContainer>
                    <Box 
                      sx={{ 
                        width: '100%', 
                        height: '100%', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                    >
                      <Avatar sx={{ width: 200, height: 200, fontSize: '5rem' }}>
                        {participants[0].name.charAt(0)}
                      </Avatar>
                    </Box>
                  </VideoContainer>
                </ParticipantVideo>
              </Grid>
            )}

            {/* Screen Share Display */}
            {isScreenSharing && (
              <Grid item xs={12}>
                <Paper
                  sx={{
                    height: 400,
                    bgcolor: '#1a1a1a',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid',
                    borderColor: 'info.main',
                  }}
                  ref={screenShareRef}
                >
                  <Stack alignItems="center" spacing={2}>
                    <ScreenShareIcon sx={{ fontSize: 64, color: 'info.main' }} />
                    <Typography variant="h6" color="white">
                      Screen Sharing Active
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Box>

        {/* Bottom Control Bar */}
        <Paper
          sx={{
            p: 2,
            bgcolor: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: 0,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            {/* Left Controls */}
            <Stack direction="row" spacing={2}>
              <Tooltip title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}>
                <ControlButton onClick={handleToggleVideo} active={!isVideoOn}>
                  {isVideoOn ? <VideoOnIcon /> : <VideoOffIcon />}
                </ControlButton>
              </Tooltip>

              <Tooltip title={isAudioOn ? 'Mute' : 'Unmute'}>
                <ControlButton onClick={handleToggleAudio} active={!isAudioOn}>
                  {isAudioOn ? <MicOnIcon /> : <MicOffIcon />}
                </ControlButton>
              </Tooltip>

              <Tooltip title={isScreenSharing ? 'Stop sharing' : 'Share screen'}>
                <ControlButton onClick={handleToggleScreenShare} active={isScreenSharing}>
                  {isScreenSharing ? <StopScreenShareIcon /> : <ScreenShareIcon />}
                </ControlButton>
              </Tooltip>

              <Tooltip title={isHandRaised ? 'Lower hand' : 'Raise hand'}>
                <ControlButton onClick={handleRaiseHand} active={isHandRaised}>
                  <HandRaiseIcon />
                </ControlButton>
              </Tooltip>
            </Stack>

            {/* Center Controls */}
            <Stack direction="row" spacing={2}>
              <Tooltip title="Reactions">
                <ControlButton>
                  <ReactionIcon />
                </ControlButton>
              </Tooltip>

              <Tooltip title={isRecording ? 'Stop recording' : 'Start recording'}>
                <ControlButton onClick={handleToggleRecording} active={isRecording}>
                  {isRecording ? <StopIcon /> : <RecordIcon />}
                </ControlButton>
              </Tooltip>

              <Tooltip title="End call">
                <ControlButton 
                  onClick={handleEndCall}
                  sx={{ 
                    bgcolor: 'error.main',
                    '&:hover': { bgcolor: 'error.dark' },
                  }}
                >
                  <EndCallIcon />
                </ControlButton>
              </Tooltip>
            </Stack>

            {/* Right Controls */}
            <Stack direction="row" spacing={2}>
              <Tooltip title="Chat">
                <Badge badgeContent={messages.length - 1} color="error">
                  <ControlButton onClick={() => setChatOpen(true)}>
                    <ChatIcon />
                  </ControlButton>
                </Badge>
              </Tooltip>

              <Tooltip title="Participants">
                <Badge badgeContent={participants.length} color="primary">
                  <ControlButton onClick={() => setParticipantsOpen(true)}>
                    <PeopleIcon />
                  </ControlButton>
                </Badge>
              </Tooltip>

              <Tooltip title="Layout">
                <ControlButton onClick={(e) => setMoreMenuAnchor(e.currentTarget)}>
                  <GridIcon />
                </ControlButton>
              </Tooltip>

              <Tooltip title="Settings">
                <ControlButton onClick={() => setSettingsOpen(true)}>
                  <SettingsIcon />
                </ControlButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>

        {/* Chat Drawer */}
        <Drawer
          anchor="right"
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          PaperProps={{
            sx: { width: 400, bgcolor: '#1a1a1a' },
          }}
        >
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Chat Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700} color="white">
                  Chat
                </Typography>
                <IconButton size="small" onClick={() => setChatOpen(false)}>
                  <CloseIcon sx={{ color: 'white' }} />
                </IconButton>
              </Stack>
            </Box>

            {/* Messages */}
            <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
              <Stack spacing={2}>
                {messages.map((msg) => (
                  msg.isSystem ? (
                    <Alert key={msg.id} severity="info" sx={{ borderRadius: 2 }}>
                      {msg.text}
                    </Alert>
                  ) : (
                    <ChatMessage key={msg.id} isOwn={msg.isOwn}>
                      <Typography variant="caption" fontWeight={600} display="block" gutterBottom>
                        {msg.sender}
                      </Typography>
                      <Typography variant="body2">{msg.text}</Typography>
                      <Typography variant="caption" sx={{ opacity: 0.7, mt: 0.5, display: 'block' }}>
                        {msg.time.toLocaleTimeString()}
                      </Typography>
                    </ChatMessage>
                  )
                ))}
              </Stack>
            </Box>

            {/* Message Input */}
            <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Stack direction="row" spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: 'white',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                    },
                  }}
                />
                <IconButton onClick={handleSendMessage} color="primary">
                  <SendIcon />
                </IconButton>
              </Stack>
            </Box>
          </Box>
        </Drawer>

        {/* Participants Drawer */}
        <Drawer
          anchor="right"
          open={participantsOpen}
          onClose={() => setParticipantsOpen(false)}
          PaperProps={{
            sx: { width: 400, bgcolor: '#1a1a1a' },
          }}
        >
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Participants Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700} color="white">
                  Participants ({participants.length})
                </Typography>
                <Stack direction="row" spacing={1}>
                  <IconButton size="small">
                    <AddPersonIcon sx={{ color: 'white' }} />
                  </IconButton>
                  <IconButton size="small" onClick={() => setParticipantsOpen(false)}>
                    <CloseIcon sx={{ color: 'white' }} />
                  </IconButton>
                </Stack>
              </Stack>
            </Box>

            {/* Participants List */}
            <List sx={{ flex: 1, overflow: 'auto' }}>
              {participants.map((participant) => (
                <ListItem key={participant.id}>
                  <ListItemAvatar>
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      badgeContent={
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: 'success.main',
                            border: '2px solid #1a1a1a',
                          }}
                        />
                      }
                    >
                      <Avatar>{participant.name.charAt(0)}</Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography variant="body2" fontWeight={600} color="white">
                          {participant.name}
                        </Typography>
                        {participant.isLocal && (
                          <Chip label="You" size="small" color="primary" sx={{ height: 20 }} />
                        )}
                      </Stack>
                    }
                    secondary={
                      <Typography variant="caption" color="grey.400">
                        {participant.role}
                      </Typography>
                    }
                  />
                  <Stack direction="row" spacing={0.5}>
                    {!participant.audioOn && <MicOffIcon sx={{ fontSize: 18, color: 'error.main' }} />}
                    {!participant.videoOn && <VideoOffIcon sx={{ fontSize: 18, color: 'error.main' }} />}
                    {participant.handRaised && <HandRaiseIcon sx={{ fontSize: 18, color: 'warning.main' }} />}
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>

        {/* Settings Dialog */}
        <Dialog
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { bgcolor: '#1a1a1a', color: 'white' },
          }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>
                Settings
              </Typography>
              <IconButton size="small" onClick={() => setSettingsOpen(false)}>
                <CloseIcon sx={{ color: 'white' }} />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              {/* Volume Control */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Volume
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <VolumeIcon sx={{ color: 'grey.400' }} />
                  <Slider
                    value={volume}
                    onChange={(e, v) => setVolume(v)}
                    sx={{ flex: 1 }}
                  />
                  <Typography variant="body2" sx={{ minWidth: 40 }}>
                    {volume}%
                  </Typography>
                </Stack>
              </Box>

              {/* Video Quality */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Video Quality
                </Typography>
                <ToggleButtonGroup
                  value={videoQuality}
                  exclusive
                  onChange={(e, v) => v && setVideoQuality(v)}
                  fullWidth
                  size="small"
                >
                  <ToggleButton value="SD">SD</ToggleButton>
                  <ToggleButton value="HD">HD</ToggleButton>
                  <ToggleButton value="FHD">Full HD</ToggleButton>
                </ToggleButtonGroup>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

              {/* Other Settings */}
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Mirror my video"
              />
              <FormControlLabel
                control={<Switch />}
                label="Enable noise cancellation"
              />
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Show participant names"
              />
            </Stack>
          </DialogContent>
        </Dialog>

        {/* Layout Menu */}
        <Menu
          anchorEl={moreMenuAnchor}
          open={Boolean(moreMenuAnchor)}
          onClose={() => setMoreMenuAnchor(null)}
        >
          <MenuItem onClick={() => { setLayoutMode('grid'); setMoreMenuAnchor(null); }}>
            <GridIcon sx={{ mr: 1 }} />
            Grid View
          </MenuItem>
          <MenuItem onClick={() => { setLayoutMode('speaker'); setMoreMenuAnchor(null); }}>
            <SpeakerIcon sx={{ mr: 1 }} />
            Speaker View
          </MenuItem>
        </Menu>
      </Box>
    </ThemeProvider>
  );
};

export default VideoConference;