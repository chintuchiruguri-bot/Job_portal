// ================================================================
// VIDEO CONTROLS COMPONENT
// Comprehensive video conference control panel
// Features: Video/Audio, Screen Share, Recording, Effects, Settings
// ================================================================

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  IconButton,
  Stack,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Slider,
  Typography,
  Switch,
  FormControlLabel,
  Button,
  Chip,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ToggleButton,
  ToggleButtonGroup,
  Grid,
  Avatar,
  Alert,
} from '@mui/material';
import {
  Videocam as VideoOnIcon,
  VideocamOff as VideoOffIcon,
  Mic as MicOnIcon,
  MicOff as MicOffIcon,
  ScreenShare as ScreenShareIcon,
  StopScreenShare as StopScreenShareIcon,
  CallEnd as EndCallIcon,
  Settings as SettingsIcon,
  MoreVert as MoreIcon,
  VolumeUp as VolumeIcon,
  VolumeOff as MuteIcon,
  FiberManualRecord as RecordIcon,
  Stop as StopIcon,
  PanTool as HandRaiseIcon,
  EmojiEmotions as ReactionIcon,
  Fullscreen as FullscreenIcon,
  FullscreenExit as ExitFullscreenIcon,
  GridView as GridIcon,
  ViewAgenda as SpeakerIcon,
  Blur as BlurIcon,
  Image as BackgroundIcon,
  Chat as ChatIcon,
  People as PeopleIcon,
  Security as SecurityIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  ArrowDropDown as DropdownIcon,
  Headset as HeadsetIcon,
  CameraAlt as CameraIcon,
  Tune as TuneIcon,
  Brightness6 as BrightnessIcon,
  Contrast as ContrastIcon,
  PhotoFilter as FilterIcon,
  ThumbUp as ThumbUpIcon,
  Favorite as HeartIcon,
  EmojiEvents as TrophyIcon,
  Celebration as CelebrationIcon,
  KeyboardArrowUp as UpIcon,
  KeyboardArrowDown as DownIcon,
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
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const ripple = keyframes`
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(4); opacity: 0; }
`;

// Styled Components
const ControlBar = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: 'rgba(0, 0, 0, 0.85)',
  backdropFilter: 'blur(20px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const ControlButton = styled(IconButton)(({ theme, active, variant = 'default' }) => {
  const getBackgroundColor = () => {
    if (active) {
      switch (variant) {
        case 'danger':
          return theme.palette.error.main;
        case 'success':
          return theme.palette.success.main;
        case 'warning':
          return theme.palette.warning.main;
        default:
          return theme.palette.primary.main;
      }
    }
    return 'rgba(255, 255, 255, 0.1)';
  };

  return {
    width: 56,
    height: 56,
    backgroundColor: getBackgroundColor(),
    color: 'white',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: active 
        ? alpha(getBackgroundColor(), 0.8)
        : 'rgba(255, 255, 255, 0.2)',
      transform: 'scale(1.05)',
    },
    position: 'relative',
    '&::after': active ? {
      content: '""',
      position: 'absolute',
      inset: -4,
      borderRadius: '50%',
      border: `2px solid ${getBackgroundColor()}`,
      animation: `${pulse} 2s ease-in-out infinite`,
    } : {},
  };
});

const CompactButton = styled(IconButton)(({ theme, active }) => ({
  width: 40,
  height: 40,
  backgroundColor: active ? theme.palette.primary.main : 'rgba(255, 255, 255, 0.08)',
  color: 'white',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: active 
      ? theme.palette.primary.dark
      : 'rgba(255, 255, 255, 0.15)',
  },
}));

const ReactionButton = styled(IconButton)(({ theme }) => ({
  width: 48,
  height: 48,
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  color: 'white',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    transform: 'scale(1.1)',
  },
}));

const VideoControls = ({
  isVideoOn: initialVideoOn = true,
  isAudioOn: initialAudioOn = true,
  isScreenSharing: initialScreenSharing = false,
  isRecording: initialRecording = false,
  onVideoToggle,
  onAudioToggle,
  onScreenShareToggle,
  onRecordToggle,
  onEndCall,
  onLayoutChange,
  showChat = true,
  showParticipants = true,
  compact = false,
}) => {
  // State
  const [isVideoOn, setIsVideoOn] = useState(initialVideoOn);
  const [isAudioOn, setIsAudioOn] = useState(initialAudioOn);
  const [isScreenSharing, setIsScreenSharing] = useState(initialScreenSharing);
  const [isRecording, setIsRecording] = useState(initialRecording);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  
  // Menu States
  const [videoMenuAnchor, setVideoMenuAnchor] = useState(null);
  const [audioMenuAnchor, setAudioMenuAnchor] = useState(null);
  const [moreMenuAnchor, setMoreMenuAnchor] = useState(null);
  const [layoutMenuAnchor, setLayoutMenuAnchor] = useState(null);
  const [effectsMenuAnchor, setEffectsMenuAnchor] = useState(null);
  const [reactionsMenuAnchor, setReactionsMenuAnchor] = useState(null);
  
  // Dialog States
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [backgroundDialogOpen, setBackgroundDialogOpen] = useState(false);
  
  // Settings States
  const [volume, setVolume] = useState(80);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [mirrorVideo, setMirrorVideo] = useState(true);
  const [noiseCancellation, setNoiseCancellation] = useState(true);
  const [virtualBackground, setVirtualBackground] = useState('none');
  const [blurBackground, setBlurBackground] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState('default');
  const [selectedMicrophone, setSelectedMicrophone] = useState('default');
  const [selectedSpeaker, setSelectedSpeaker] = useState('default');
  const [layout, setLayout] = useState('grid');

  // Mock device data
  const cameras = [
    { id: 'default', name: 'Default Camera' },
    { id: 'camera1', name: 'HD Webcam' },
    { id: 'camera2', name: 'External Camera' },
  ];

  const microphones = [
    { id: 'default', name: 'Default Microphone' },
    { id: 'mic1', name: 'Headset Microphone' },
    { id: 'mic2', name: 'External Microphone' },
  ];

  const speakers = [
    { id: 'default', name: 'Default Speaker' },
    { id: 'speaker1', name: 'Headphones' },
    { id: 'speaker2', name: 'External Speaker' },
  ];

  const backgrounds = [
    { id: 'none', name: 'None', preview: null },
    { id: 'blur', name: 'Blur Background', preview: null },
    { id: 'office', name: 'Modern Office', preview: '🏢' },
    { id: 'home', name: 'Home Office', preview: '🏠' },
    { id: 'beach', name: 'Beach', preview: '🏖️' },
    { id: 'mountains', name: 'Mountains', preview: '🏔️' },
  ];

  // Recording timer
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Handlers
  const handleVideoToggle = () => {
    const newState = !isVideoOn;
    setIsVideoOn(newState);
    if (onVideoToggle) onVideoToggle(newState);
  };

  const handleAudioToggle = () => {
    const newState = !isAudioOn;
    setIsAudioOn(newState);
    if (onAudioToggle) onAudioToggle(newState);
  };

  const handleScreenShareToggle = () => {
    const newState = !isScreenSharing;
    setIsScreenSharing(newState);
    if (onScreenShareToggle) onScreenShareToggle(newState);
  };

  const handleRecordToggle = () => {
    const newState = !isRecording;
    setIsRecording(newState);
    if (onRecordToggle) onRecordToggle(newState);
  };

  const handleRaiseHand = () => {
    setIsHandRaised(!isHandRaised);
  };

  const handleEndCall = () => {
    if (onEndCall) onEndCall();
  };

  const handleLayoutChange = (newLayout) => {
    setLayout(newLayout);
    if (onLayoutChange) onLayoutChange(newLayout);
    setLayoutMenuAnchor(null);
  };

  const handleReaction = (reaction) => {
    console.log('Reaction sent:', reaction);
    setReactionsMenuAnchor(null);
  };

  const handleBackgroundChange = (bgId) => {
    setVirtualBackground(bgId);
    setBlurBackground(bgId === 'blur');
    setBackgroundDialogOpen(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (compact) {
    return (
      <ThemeProvider theme={theme}>
        <ControlBar elevation={3}>
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
            <CompactButton
              onClick={handleAudioToggle}
              active={!isAudioOn}
            >
              {isAudioOn ? <MicOnIcon /> : <MicOffIcon />}
            </CompactButton>
            <CompactButton
              onClick={handleVideoToggle}
              active={!isVideoOn}
            >
              {isVideoOn ? <VideoOnIcon /> : <VideoOffIcon />}
            </CompactButton>
            <CompactButton
              onClick={handleScreenShareToggle}
              active={isScreenSharing}
            >
              {isScreenSharing ? <StopScreenShareIcon /> : <ScreenShareIcon />}
            </CompactButton>
            <CompactButton
              onClick={handleEndCall}
              sx={{ bgcolor: 'error.main', '&:hover': { bgcolor: 'error.dark' } }}
            >
              <EndCallIcon />
            </CompactButton>
          </Stack>
        </ControlBar>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <ControlBar elevation={8}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          {/* Left Controls */}
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Video Control */}
            <Box>
              <Tooltip title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}>
                <ControlButton
                  onClick={handleVideoToggle}
                  active={!isVideoOn}
                  variant="danger"
                >
                  {isVideoOn ? <VideoOnIcon /> : <VideoOffIcon />}
                </ControlButton>
              </Tooltip>
              <IconButton
                size="small"
                onClick={(e) => setVideoMenuAnchor(e.currentTarget)}
                sx={{ color: 'white', mt: 0.5 }}
              >
                <UpIcon />
              </IconButton>
            </Box>

            {/* Audio Control */}
            <Box>
              <Tooltip title={isAudioOn ? 'Mute' : 'Unmute'}>
                <ControlButton
                  onClick={handleAudioToggle}
                  active={!isAudioOn}
                  variant="danger"
                >
                  {isAudioOn ? <MicOnIcon /> : <MicOffIcon />}
                </ControlButton>
              </Tooltip>
              <IconButton
                size="small"
                onClick={(e) => setAudioMenuAnchor(e.currentTarget)}
                sx={{ color: 'white', mt: 0.5 }}
              >
                <UpIcon />
              </IconButton>
            </Box>

            {/* Screen Share */}
            <Tooltip title={isScreenSharing ? 'Stop sharing' : 'Share screen'}>
              <ControlButton
                onClick={handleScreenShareToggle}
                active={isScreenSharing}
                variant="warning"
              >
                {isScreenSharing ? <StopScreenShareIcon /> : <ScreenShareIcon />}
              </ControlButton>
            </Tooltip>

            {/* Raise Hand */}
            <Tooltip title={isHandRaised ? 'Lower hand' : 'Raise hand'}>
              <ControlButton
                onClick={handleRaiseHand}
                active={isHandRaised}
                variant="warning"
              >
                <HandRaiseIcon />
              </ControlButton>
            </Tooltip>
          </Stack>

          {/* Center Controls */}
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Recording */}
            {isRecording && (
              <Chip
                icon={<RecordIcon sx={{ animation: `${pulse} 1.5s infinite` }} />}
                label={formatTime(recordingTime)}
                sx={{
                  bgcolor: 'error.main',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1rem',
                  px: 2,
                  height: 40,
                }}
              />
            )}

            {/* Record Toggle */}
            <Tooltip title={isRecording ? 'Stop recording' : 'Start recording'}>
              <ControlButton
                onClick={handleRecordToggle}
                active={isRecording}
                variant="danger"
              >
                {isRecording ? <StopIcon /> : <RecordIcon />}
              </ControlButton>
            </Tooltip>

            {/* End Call */}
            <Tooltip title="End call">
              <ControlButton
                onClick={handleEndCall}
                variant="danger"
                sx={{
                  width: 72,
                  bgcolor: 'error.main',
                  '&:hover': { bgcolor: 'error.dark' },
                }}
              >
                <EndCallIcon />
              </ControlButton>
            </Tooltip>

            {/* Reactions */}
            <Tooltip title="Reactions">
              <ControlButton onClick={(e) => setReactionsMenuAnchor(e.currentTarget)}>
                <ReactionIcon />
              </ControlButton>
            </Tooltip>
          </Stack>

          {/* Right Controls */}
          <Stack direction="row" spacing={2} alignItems="center">
            {showChat && (
              <Tooltip title="Chat">
                <ControlButton>
                  <ChatIcon />
                </ControlButton>
              </Tooltip>
            )}

            {showParticipants && (
              <Tooltip title="Participants">
                <Badge badgeContent={3} color="primary">
                  <ControlButton>
                    <PeopleIcon />
                  </ControlButton>
                </Badge>
              </Tooltip>
            )}

            <Tooltip title="Layout">
              <ControlButton onClick={(e) => setLayoutMenuAnchor(e.currentTarget)}>
                {layout === 'grid' ? <GridIcon /> : <SpeakerIcon />}
              </ControlButton>
            </Tooltip>

            <Tooltip title="Effects">
              <ControlButton onClick={(e) => setEffectsMenuAnchor(e.currentTarget)}>
                <FilterIcon />
              </ControlButton>
            </Tooltip>

            <Tooltip title="Settings">
              <ControlButton onClick={() => setSettingsDialogOpen(true)}>
                <SettingsIcon />
              </ControlButton>
            </Tooltip>

            <Tooltip title="More">
              <ControlButton onClick={(e) => setMoreMenuAnchor(e.currentTarget)}>
                <MoreIcon />
              </ControlButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Video Settings Menu */}
        <Menu
          anchorEl={videoMenuAnchor}
          open={Boolean(videoMenuAnchor)}
          onClose={() => setVideoMenuAnchor(null)}
        >
          <MenuItem disabled>
            <Typography variant="caption" color="text.secondary">
              Camera Settings
            </Typography>
          </MenuItem>
          <Divider />
          {cameras.map((camera) => (
            <MenuItem
              key={camera.id}
              selected={selectedCamera === camera.id}
              onClick={() => {
                setSelectedCamera(camera.id);
                setVideoMenuAnchor(null);
              }}
            >
              <ListItemIcon>
                <CameraIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{camera.name}</ListItemText>
              {selectedCamera === camera.id && <CheckIcon fontSize="small" />}
            </MenuItem>
          ))}
        </Menu>

        {/* Audio Settings Menu */}
        <Menu
          anchorEl={audioMenuAnchor}
          open={Boolean(audioMenuAnchor)}
          onClose={() => setAudioMenuAnchor(null)}
        >
          <MenuItem disabled>
            <Typography variant="caption" color="text.secondary">
              Microphone
            </Typography>
          </MenuItem>
          {microphones.map((mic) => (
            <MenuItem
              key={mic.id}
              selected={selectedMicrophone === mic.id}
              onClick={() => {
                setSelectedMicrophone(mic.id);
              }}
            >
              <ListItemIcon>
                <MicOnIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{mic.name}</ListItemText>
              {selectedMicrophone === mic.id && <CheckIcon fontSize="small" />}
            </MenuItem>
          ))}
          <Divider />
          <MenuItem disabled>
            <Typography variant="caption" color="text.secondary">
              Speaker
            </Typography>
          </MenuItem>
          {speakers.map((speaker) => (
            <MenuItem
              key={speaker.id}
              selected={selectedSpeaker === speaker.id}
              onClick={() => {
                setSelectedSpeaker(speaker.id);
                setAudioMenuAnchor(null);
              }}
            >
              <ListItemIcon>
                <HeadsetIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{speaker.name}</ListItemText>
              {selectedSpeaker === speaker.id && <CheckIcon fontSize="small" />}
            </MenuItem>
          ))}
        </Menu>

        {/* Layout Menu */}
        <Menu
          anchorEl={layoutMenuAnchor}
          open={Boolean(layoutMenuAnchor)}
          onClose={() => setLayoutMenuAnchor(null)}
        >
          <MenuItem onClick={() => handleLayoutChange('grid')}>
            <ListItemIcon>
              <GridIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Grid View</ListItemText>
            {layout === 'grid' && <CheckIcon fontSize="small" />}
          </MenuItem>
          <MenuItem onClick={() => handleLayoutChange('speaker')}>
            <ListItemIcon>
              <SpeakerIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Speaker View</ListItemText>
            {layout === 'speaker' && <CheckIcon fontSize="small" />}
          </MenuItem>
        </Menu>

        {/* Effects Menu */}
        <Menu
          anchorEl={effectsMenuAnchor}
          open={Boolean(effectsMenuAnchor)}
          onClose={() => setEffectsMenuAnchor(null)}
        >
          <MenuItem onClick={() => setBackgroundDialogOpen(true)}>
            <ListItemIcon>
              <BackgroundIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Virtual Background</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => {
            setBlurBackground(!blurBackground);
            setEffectsMenuAnchor(null);
          }}>
            <ListItemIcon>
              <BlurIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Blur Background</ListItemText>
            {blurBackground && <CheckIcon fontSize="small" />}
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setSettingsDialogOpen(true)}>
            <ListItemIcon>
              <TuneIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Advanced Settings</ListItemText>
          </MenuItem>
        </Menu>

        {/* Reactions Menu */}
        <Menu
          anchorEl={reactionsMenuAnchor}
          open={Boolean(reactionsMenuAnchor)}
          onClose={() => setReactionsMenuAnchor(null)}
        >
          <Grid container spacing={1} sx={{ p: 2, maxWidth: 300 }}>
            {[
              { icon: <ThumbUpIcon />, label: '👍', color: '#3b82f6' },
              { icon: <HeartIcon />, label: '❤️', color: '#ef4444' },
              { icon: <TrophyIcon />, label: '🏆', color: '#f59e0b' },
              { icon: <CelebrationIcon />, label: '🎉', color: '#10b981' },
            ].map((reaction, idx) => (
              <Grid item xs={3} key={idx}>
                <Tooltip title={reaction.label}>
                  <ReactionButton onClick={() => handleReaction(reaction.label)}>
                    <Typography variant="h4">{reaction.label}</Typography>
                  </ReactionButton>
                </Tooltip>
              </Grid>
            ))}
          </Grid>
        </Menu>

        {/* More Menu */}
        <Menu
          anchorEl={moreMenuAnchor}
          open={Boolean(moreMenuAnchor)}
          onClose={() => setMoreMenuAnchor(null)}
        >
          <MenuItem>
            <ListItemIcon>
              <FullscreenIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Fullscreen</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <SecurityIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Security</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setSettingsDialogOpen(true)}>
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Settings</ListItemText>
          </MenuItem>
        </Menu>

        {/* Settings Dialog */}
        <Dialog
          open={settingsDialogOpen}
          onClose={() => setSettingsDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>
                Video Settings
              </Typography>
              <IconButton size="small" onClick={() => setSettingsDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3}>
              {/* Volume */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Volume
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <VolumeIcon color="action" />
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

              {/* Brightness */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Brightness
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <BrightnessIcon color="action" />
                  <Slider
                    value={brightness}
                    onChange={(e, v) => setBrightness(v)}
                    sx={{ flex: 1 }}
                  />
                  <Typography variant="body2" sx={{ minWidth: 40 }}>
                    {brightness}%
                  </Typography>
                </Stack>
              </Box>

              {/* Contrast */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Contrast
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <ContrastIcon color="action" />
                  <Slider
                    value={contrast}
                    onChange={(e, v) => setContrast(v)}
                    sx={{ flex: 1 }}
                  />
                  <Typography variant="body2" sx={{ minWidth: 40 }}>
                    {contrast}%
                  </Typography>
                </Stack>
              </Box>

              <Divider />

              {/* Switches */}
              <FormControlLabel
                control={
                  <Switch
                    checked={mirrorVideo}
                    onChange={(e) => setMirrorVideo(e.target.checked)}
                  />
                }
                label="Mirror my video"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={noiseCancellation}
                    onChange={(e) => setNoiseCancellation(e.target.checked)}
                  />
                }
                label="Noise cancellation"
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSettingsDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Background Dialog */}
        <Dialog
          open={backgroundDialogOpen}
          onClose={() => setBackgroundDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>
                Virtual Background
              </Typography>
              <IconButton size="small" onClick={() => setBackgroundDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              {backgrounds.map((bg) => (
                <Grid item xs={6} sm={4} key={bg.id}>
                  <Paper
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      cursor: 'pointer',
                      border: virtualBackground === bg.id ? 2 : 1,
                      borderColor: virtualBackground === bg.id ? 'primary.main' : 'divider',
                      transition: 'all 0.2s',
                      '&:hover': {
                        borderColor: 'primary.main',
                        transform: 'scale(1.02)',
                      },
                    }}
                    onClick={() => handleBackgroundChange(bg.id)}
                  >
                    <Box sx={{ fontSize: '3rem', mb: 1 }}>
                      {bg.preview || '📷'}
                    </Box>
                    <Typography variant="body2" fontWeight={600}>
                      {bg.name}
                    </Typography>
                    {virtualBackground === bg.id && (
                      <CheckIcon color="primary" sx={{ mt: 1 }} />
                    )}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
        </Dialog>
      </ControlBar>
    </ThemeProvider>
  );
};

export default VideoControls;