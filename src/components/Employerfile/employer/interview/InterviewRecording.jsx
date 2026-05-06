// ================================================================
// INTERVIEW RECORDING COMPONENT
// Comprehensive interview recording management
// Features: Record, Pause, Stop, Preview, Save, Quality settings
// ================================================================

import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Avatar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import {
  FiberManualRecord as RecordIcon,
  Stop as StopIcon,
  Pause as PauseIcon,
  PlayArrow as PlayIcon,
  Save as SaveIcon,
  Download as DownloadIcon,
  Delete as DeleteIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  VideoLibrary as VideoIcon,
  Mic as MicIcon,
  Videocam as CameraIcon,
  HighQuality as QualityIcon,
  Storage as StorageIcon,
  Timer as TimerIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Folder as FolderIcon,
  Share as ShareIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Cloud as CloudIcon,
  CloudUpload as UploadIcon,
  Assessment as AnalyticsIcon,
  Movie as MovieIcon,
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

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const RecordingCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.4s ease-out`,
  '&:hover': {
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const StatusIndicator = styled(Box)(({ theme, status }) => {
  const getColor = () => {
    switch (status) {
      case 'recording':
        return theme.palette.error.main;
      case 'paused':
        return theme.palette.warning.main;
      case 'stopped':
        return theme.palette.info.main;
      default:
        return theme.palette.grey[500];
    }
  };

  return {
    width: 12,
    height: 12,
    borderRadius: '50%',
    backgroundColor: getColor(),
    animation: status === 'recording' ? `${blink} 1.5s infinite` : 'none',
  };
});

const ControlButton = styled(Button)(({ theme, variant }) => ({
  minWidth: 120,
  height: 48,
  borderRadius: 24,
  fontWeight: 700,
  textTransform: 'none',
  boxShadow: 'none',
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
  },
}));

const InterviewRecording = ({
  interviewId,
  candidateName = "John Smith",
  position = "Senior Developer",
  onSaveRecording,
  onClose,
}) => {
  // State Management
  const [recordingStatus, setRecordingStatus] = useState('idle'); // idle, recording, paused, stopped
  const [recordingTime, setRecordingTime] = useState(0);
  const [fileSize, setFileSize] = useState(0);
  const [recordings, setRecordings] = useState([]);
  
  // Settings State
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  
  const [recordingName, setRecordingName] = useState(`Interview_${candidateName}_${new Date().toLocaleDateString()}`);
  const [videoQuality, setVideoQuality] = useState('HD');
  const [audioQuality, setAudioQuality] = useState('High');
  const [fps, setFps] = useState(30);
  const [bitrate, setBitrate] = useState(5000);
  const [saveToCloud, setSaveToCloud] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [includeAudio, setIncludeAudio] = useState(true);
  const [includeVideo, setIncludeVideo] = useState(true);
  
  // Preview State
  const [currentRecording, setCurrentRecording] = useState(null);
  
  // Refs
  const timerRef = useRef(null);
  const videoPreviewRef = useRef(null);

  // Timer Effect
  useEffect(() => {
    if (recordingStatus === 'recording') {
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
        setFileSize(prev => prev + 0.5); // Simulate file size increase
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [recordingStatus]);

  // Handlers
  const handleStartRecording = () => {
    setRecordingStatus('recording');
    setRecordingTime(0);
    setFileSize(0);
  };

  const handlePauseRecording = () => {
    setRecordingStatus('paused');
  };

  const handleResumeRecording = () => {
    setRecordingStatus('recording');
  };

  const handleStopRecording = () => {
    setRecordingStatus('stopped');
    setSaveDialogOpen(true);
  };

  const handleSaveRecording = () => {
    const newRecording = {
      id: Date.now(),
      name: recordingName,
      duration: recordingTime,
      size: fileSize,
      quality: videoQuality,
      date: new Date(),
      thumbnail: null,
    };
    
    setRecordings([...recordings, newRecording]);
    
    if (onSaveRecording) {
      onSaveRecording(newRecording);
    }
    
    setSaveDialogOpen(false);
    setRecordingStatus('idle');
    setRecordingTime(0);
    setFileSize(0);
  };

  const handleDiscardRecording = () => {
    setSaveDialogOpen(false);
    setRecordingStatus('idle');
    setRecordingTime(0);
    setFileSize(0);
  };

  const handlePreviewRecording = (recording) => {
    setCurrentRecording(recording);
    setPreviewDialogOpen(true);
  };

  const handleDeleteRecording = (recordingId) => {
    setRecordings(recordings.filter(r => r.id !== recordingId));
  };

  const handleDownloadRecording = (recording) => {
    console.log('Downloading recording:', recording.name);
    // Implement download logic
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (mb) => {
    if (mb < 1024) {
      return `${mb.toFixed(1)} MB`;
    }
    return `${(mb / 1024).toFixed(2)} GB`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'recording':
        return 'error';
      case 'paused':
        return 'warning';
      case 'stopped':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'recording':
        return 'Recording';
      case 'paused':
        return 'Paused';
      case 'stopped':
        return 'Stopped';
      default:
        return 'Ready';
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ maxWidth: 1200, margin: '0 auto', p: 3 }}>
        {/* Header */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Interview Recording
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {candidateName} - {position}
              </Typography>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                icon={<StatusIndicator status={recordingStatus} />}
                label={getStatusLabel(recordingStatus)}
                color={getStatusColor(recordingStatus)}
                sx={{
                  bgcolor: 'white',
                  fontWeight: 700,
                  height: 36,
                }}
              />
              <IconButton
                onClick={() => setSettingsOpen(true)}
                sx={{ color: 'white' }}
              >
                <SettingsIcon />
              </IconButton>
              {onClose && (
                <IconButton onClick={onClose} sx={{ color: 'white' }}>
                  <CloseIcon />
                </IconButton>
              )}
            </Stack>
          </Stack>
        </Paper>

        <Grid container spacing={3}>
          {/* Left Panel - Recording Controls */}
          <Grid item xs={12} md={8}>
            <Stack spacing={3}>
              {/* Recording Display */}
              <RecordingCard>
                <CardContent>
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      paddingTop: '56.25%', // 16:9 aspect ratio
                      bgcolor: '#000',
                      borderRadius: 2,
                      overflow: 'hidden',
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                      ref={videoPreviewRef}
                    >
                      <Stack alignItems="center" spacing={2}>
                        <Avatar
                          sx={{
                            width: 120,
                            height: 120,
                            bgcolor: 'white',
                            color: 'primary.main',
                            fontSize: '3rem',
                          }}
                        >
                          {candidateName.charAt(0)}
                        </Avatar>
                        <Typography variant="h6" color="white">
                          {recordingStatus === 'recording' ? 'Recording in progress...' : 
                           recordingStatus === 'paused' ? 'Recording paused' :
                           'Ready to record'}
                        </Typography>
                      </Stack>
                    </Box>

                    {/* Recording Indicator Overlay */}
                    {recordingStatus === 'recording' && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          bgcolor: 'rgba(239, 68, 68, 0.9)',
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                        }}
                      >
                        <RecordIcon
                          sx={{
                            fontSize: 16,
                            animation: `${pulse} 1.5s infinite`,
                          }}
                        />
                        <Typography variant="body2" fontWeight={700}>
                          REC
                        </Typography>
                      </Box>
                    )}

                    {/* Timer Overlay */}
                    {(recordingStatus === 'recording' || recordingStatus === 'paused') && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          bgcolor: 'rgba(0, 0, 0, 0.8)',
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="h6" fontWeight={700} color="white">
                          {formatTime(recordingTime)}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Control Buttons */}
                  <Stack direction="row" spacing={2} justifyContent="center">
                    {recordingStatus === 'idle' && (
                      <ControlButton
                        variant="contained"
                        color="error"
                        startIcon={<RecordIcon />}
                        onClick={handleStartRecording}
                      >
                        Start Recording
                      </ControlButton>
                    )}

                    {recordingStatus === 'recording' && (
                      <>
                        <ControlButton
                          variant="contained"
                          color="warning"
                          startIcon={<PauseIcon />}
                          onClick={handlePauseRecording}
                        >
                          Pause
                        </ControlButton>
                        <ControlButton
                          variant="contained"
                          color="error"
                          startIcon={<StopIcon />}
                          onClick={handleStopRecording}
                        >
                          Stop
                        </ControlButton>
                      </>
                    )}

                    {recordingStatus === 'paused' && (
                      <>
                        <ControlButton
                          variant="contained"
                          color="success"
                          startIcon={<PlayIcon />}
                          onClick={handleResumeRecording}
                        >
                          Resume
                        </ControlButton>
                        <ControlButton
                          variant="contained"
                          color="error"
                          startIcon={<StopIcon />}
                          onClick={handleStopRecording}
                        >
                          Stop
                        </ControlButton>
                      </>
                    )}

                    {recordingStatus === 'stopped' && (
                      <ControlButton
                        variant="contained"
                        color="primary"
                        startIcon={<RecordIcon />}
                        onClick={handleStartRecording}
                      >
                        New Recording
                      </ControlButton>
                    )}
                  </Stack>
                </CardContent>
              </RecordingCard>

              {/* Recording Stats */}
              <RecordingCard>
                <CardContent>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Recording Statistics
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <Stack alignItems="center" spacing={1}>
                        <TimerIcon color="primary" sx={{ fontSize: 32 }} />
                        <Typography variant="h6" fontWeight={700}>
                          {formatTime(recordingTime)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Duration
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Stack alignItems="center" spacing={1}>
                        <StorageIcon color="info" sx={{ fontSize: 32 }} />
                        <Typography variant="h6" fontWeight={700}>
                          {formatFileSize(fileSize)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          File Size
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Stack alignItems="center" spacing={1}>
                        <QualityIcon color="success" sx={{ fontSize: 32 }} />
                        <Typography variant="h6" fontWeight={700}>
                          {videoQuality}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Quality
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Stack alignItems="center" spacing={1}>
                        <CameraIcon color="warning" sx={{ fontSize: 32 }} />
                        <Typography variant="h6" fontWeight={700}>
                          {fps} FPS
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Frame Rate
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                </CardContent>
              </RecordingCard>
            </Stack>
          </Grid>

          {/* Right Panel - Recordings List */}
          <Grid item xs={12} md={4}>
            <RecordingCard>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography variant="h6" fontWeight={700}>
                    Saved Recordings
                  </Typography>
                  <Chip label={recordings.length} color="primary" size="small" />
                </Stack>
                <Divider sx={{ mb: 2 }} />

                {recordings.length === 0 ? (
                  <Alert severity="info" icon={<InfoIcon />}>
                    No recordings yet. Start recording to save your first interview.
                  </Alert>
                ) : (
                  <List sx={{ maxHeight: 500, overflow: 'auto' }}>
                    {recordings.map((recording) => (
                      <ListItem
                        key={recording.id}
                        sx={{
                          mb: 1,
                          bgcolor: alpha(theme.palette.divider, 0.03),
                          borderRadius: 2,
                          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        }}
                      >
                        <ListItemIcon>
                          <MovieIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body2" fontWeight={600} noWrap>
                              {recording.name}
                            </Typography>
                          }
                          secondary={
                            <Stack spacing={0.5}>
                              <Typography variant="caption" color="text.secondary">
                                {formatTime(recording.duration)} • {formatFileSize(recording.size)}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {recording.date.toLocaleString()}
                              </Typography>
                            </Stack>
                          }
                        />
                        <ListItemSecondaryAction>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="Preview">
                              <IconButton
                                size="small"
                                onClick={() => handlePreviewRecording(recording)}
                              >
                                <ViewIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Download">
                              <IconButton
                                size="small"
                                onClick={() => handleDownloadRecording(recording)}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleDeleteRecording(recording.id)}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </RecordingCard>
          </Grid>
        </Grid>

        {/* Settings Dialog */}
        <Dialog
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <SettingsIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Recording Settings
                </Typography>
              </Stack>
              <IconButton size="small" onClick={() => setSettingsOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              {/* Video Quality */}
              <FormControl fullWidth>
                <InputLabel>Video Quality</InputLabel>
                <Select
                  value={videoQuality}
                  onChange={(e) => setVideoQuality(e.target.value)}
                  label="Video Quality"
                >
                  <MenuItem value="SD">SD (480p)</MenuItem>
                  <MenuItem value="HD">HD (720p)</MenuItem>
                  <MenuItem value="FHD">Full HD (1080p)</MenuItem>
                  <MenuItem value="4K">4K (2160p)</MenuItem>
                </Select>
              </FormControl>

              {/* Audio Quality */}
              <FormControl fullWidth>
                <InputLabel>Audio Quality</InputLabel>
                <Select
                  value={audioQuality}
                  onChange={(e) => setAudioQuality(e.target.value)}
                  label="Audio Quality"
                >
                  <MenuItem value="Low">Low (64 kbps)</MenuItem>
                  <MenuItem value="Medium">Medium (128 kbps)</MenuItem>
                  <MenuItem value="High">High (256 kbps)</MenuItem>
                  <MenuItem value="Lossless">Lossless (320 kbps)</MenuItem>
                </Select>
              </FormControl>

              {/* Frame Rate */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Frame Rate: {fps} FPS
                </Typography>
                <Slider
                  value={fps}
                  onChange={(e, v) => setFps(v)}
                  min={15}
                  max={60}
                  step={15}
                  marks={[
                    { value: 15, label: '15' },
                    { value: 30, label: '30' },
                    { value: 60, label: '60' },
                  ]}
                />
              </Box>

              {/* Bitrate */}
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Bitrate: {bitrate} kbps
                </Typography>
                <Slider
                  value={bitrate}
                  onChange={(e, v) => setBitrate(v)}
                  min={1000}
                  max={10000}
                  step={1000}
                  marks={[
                    { value: 1000, label: '1M' },
                    { value: 5000, label: '5M' },
                    { value: 10000, label: '10M' },
                  ]}
                />
              </Box>

              <Divider />

              {/* Switches */}
              <FormControlLabel
                control={
                  <Switch
                    checked={includeVideo}
                    onChange={(e) => setIncludeVideo(e.target.checked)}
                  />
                }
                label="Include Video"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={includeAudio}
                    onChange={(e) => setIncludeAudio(e.target.checked)}
                  />
                }
                label="Include Audio"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={autoSave}
                    onChange={(e) => setAutoSave(e.target.checked)}
                  />
                }
                label="Auto-save recordings"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={saveToCloud}
                    onChange={(e) => setSaveToCloud(e.target.checked)}
                  />
                }
                label="Save to cloud"
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSettingsOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Save Recording Dialog */}
        <Dialog
          open={saveDialogOpen}
          onClose={() => {}}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Typography variant="h6" fontWeight={700}>
              Save Recording
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <Alert severity="success" icon={<CheckIcon />}>
                Recording completed successfully!
              </Alert>

              <TextField
                fullWidth
                label="Recording Name"
                value={recordingName}
                onChange={(e) => setRecordingName(e.target.value)}
                placeholder="Enter recording name"
              />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.info.main, 0.05) }}>
                    <TimerIcon color="info" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h6" fontWeight={700}>
                      {formatTime(recordingTime)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Duration
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.success.main, 0.05) }}>
                    <StorageIcon color="success" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h6" fontWeight={700}>
                      {formatFileSize(fileSize)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      File Size
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              {saveToCloud && (
                <Alert severity="info" icon={<CloudIcon />}>
                  Recording will be automatically uploaded to cloud storage
                </Alert>
              )}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleDiscardRecording} color="error">
              Discard
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSaveRecording}
            >
              Save Recording
            </Button>
          </DialogActions>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog
          open={previewDialogOpen}
          onClose={() => setPreviewDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>
                {currentRecording?.name}
              </Typography>
              <IconButton size="small" onClick={() => setPreviewDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Box
              sx={{
                width: '100%',
                paddingTop: '56.25%',
                bgcolor: '#000',
                borderRadius: 2,
                position: 'relative',
                mb: 2,
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                <Stack alignItems="center" spacing={2}>
                  <PlayIcon sx={{ fontSize: 64, color: 'white' }} />
                  <Typography variant="h6" color="white">
                    Video Preview
                  </Typography>
                </Stack>
              </Box>
            </Box>

            {currentRecording && (
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Duration
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatTime(currentRecording.duration)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    File Size
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {formatFileSize(currentRecording.size)}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Quality
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {currentRecording.quality}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {currentRecording.date.toLocaleDateString()}
                  </Typography>
                </Grid>
              </Grid>
            )}
          </DialogContent>
          <DialogActions>
            <Button startIcon={<ShareIcon />}>Share</Button>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={() => currentRecording && handleDownloadRecording(currentRecording)}
            >
              Download
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default InterviewRecording;