// ================================================================
// INTERVIEW SETUP MODAL COMPONENT
// Complete interview scheduling modal with full form
// Features: Multi-step form, Validation, Calendar, Interviewers
// ================================================================

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  Grid,
  Chip,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemButton,
  Checkbox,
  Switch,
  FormControlLabel,
  FormGroup,
  Radio,
  RadioGroup,
  Autocomplete,
  InputAdornment,
  Alert,
  Collapse,
  LinearProgress,
  Tabs,
  Tab,
  Card,
  CardContent,
} from '@mui/material';
import {
  Close as CloseIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  Person as PersonIcon,
  VideoCall as VideoIcon,
  LocationOn as LocationIcon,
  Business as CompanyIcon,
  Work as JobIcon,
  Description as DescriptionIcon,
  Notifications as NotificationIcon,
  Link as LinkIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Check as CheckIcon,
  Event as EventIcon,
  Schedule as ScheduleIcon,
  Group as GroupIcon,
  AttachFile as AttachIcon,
  Notes as NotesIcon,
  Timer as DurationIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  ArrowForward as NextIcon,
  ArrowBack as BackIcon,
  Save as SaveIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';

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

// Styled Components
const StepperContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  '& .MuiStepLabel-root .Mui-completed': {
    color: theme.palette.success.main,
  },
  '& .MuiStepLabel-root .Mui-active': {
    color: theme.palette.primary.main,
  },
}));

const SectionCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 12,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  marginBottom: theme.spacing(2),
}));

const InterviewerCard = styled(Paper)(({ theme, selected }) => ({
  padding: theme.spacing(2),
  borderRadius: 12,
  border: `2px solid ${selected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

// Mock Data
const mockCandidates = [
  { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1 234-567-8900', position: 'Senior Developer' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 234-567-8901', position: 'Product Manager' },
  { id: 3, name: 'Michael Chen', email: 'michael.c@email.com', phone: '+1 234-567-8902', position: 'UX Designer' },
];

const mockInterviewers = [
  { id: 1, name: 'Alice Williams', role: 'Technical Lead', department: 'Engineering', avatar: null },
  { id: 2, name: 'Bob Martinez', role: 'Senior Developer', department: 'Engineering', avatar: null },
  { id: 3, name: 'Carol Davis', role: 'HR Manager', department: 'Human Resources', avatar: null },
  { id: 4, name: 'David Brown', role: 'Engineering Manager', department: 'Engineering', avatar: null },
];

const interviewTypes = [
  { value: 'technical', label: 'Technical Interview', icon: <JobIcon /> },
  { value: 'behavioral', label: 'Behavioral Interview', icon: <PersonIcon /> },
  { value: 'system-design', label: 'System Design', icon: <DescriptionIcon /> },
  { value: 'cultural-fit', label: 'Cultural Fit', icon: <GroupIcon /> },
  { value: 'hr-screening', label: 'HR Screening', icon: <PersonIcon /> },
  { value: 'final-round', label: 'Final Round', icon: <CheckIcon /> },
];

const meetingPlatforms = [
  { value: 'google-meet', label: 'Google Meet', color: '#4285F4' },
  { value: 'zoom', label: 'Zoom', color: '#2D8CFF' },
  { value: 'teams', label: 'Microsoft Teams', color: '#5B5FC7' },
  { value: 'phone', label: 'Phone Call', color: '#10b981' },
  { value: 'in-person', label: 'In-Person', color: '#f59e0b' },
];

const InterviewSetupModal = ({ open, onClose, onSave, candidateId = null }) => {
  // State
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    candidate: candidateId || null,
    interviewType: '',
    date: null,
    startTime: null,
    endTime: null,
    duration: 60,
    meetingPlatform: '',
    meetingLink: '',
    location: '',
    interviewers: [],
    description: '',
    notes: '',
    sendReminder: true,
    reminderTime: 30,
    sendInvite: true,
    recordInterview: false,
    attachments: [],
  });

  const [errors, setErrors] = useState({});
  const [tabValue, setTabValue] = useState(0);

  const steps = ['Basic Info', 'Schedule', 'Interviewers', 'Details', 'Review'];

  // Handlers
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleInterviewerToggle = (interviewerId) => {
    const currentInterviewers = formData.interviewers;
    const newInterviewers = currentInterviewers.includes(interviewerId)
      ? currentInterviewers.filter(id => id !== interviewerId)
      : [...currentInterviewers, interviewerId];
    handleChange('interviewers', newInterviewers);
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 0: // Basic Info
        if (!formData.candidate) newErrors.candidate = 'Please select a candidate';
        if (!formData.interviewType) newErrors.interviewType = 'Please select interview type';
        break;
      case 1: // Schedule
        if (!formData.date) newErrors.date = 'Please select a date';
        if (!formData.startTime) newErrors.startTime = 'Please select start time';
        if (!formData.meetingPlatform) newErrors.meetingPlatform = 'Please select meeting platform';
        if (formData.meetingPlatform !== 'in-person' && !formData.meetingLink) {
          newErrors.meetingLink = 'Please provide meeting link';
        }
        break;
      case 2: // Interviewers
        if (formData.interviewers.length === 0) {
          newErrors.interviewers = 'Please select at least one interviewer';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSave = () => {
    if (validateStep(activeStep)) {
      if (onSave) onSave(formData);
      handleClose();
    }
  };

  const handleClose = () => {
    setActiveStep(0);
    setFormData({
      candidate: candidateId || null,
      interviewType: '',
      date: null,
      startTime: null,
      endTime: null,
      duration: 60,
      meetingPlatform: '',
      meetingLink: '',
      location: '',
      interviewers: [],
      description: '',
      notes: '',
      sendReminder: true,
      reminderTime: 30,
      sendInvite: true,
      recordInterview: false,
      attachments: [],
    });
    setErrors({});
    if (onClose) onClose();
  };

  // Get selected candidate
  const selectedCandidate = mockCandidates.find(c => c.id === formData.candidate);
  const selectedInterviewers = mockInterviewers.filter(i => formData.interviewers.includes(i.id));

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              maxHeight: '90vh',
            },
          }}
        >
          {/* Header */}
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <EventIcon color="primary" />
                <Typography variant="h5" fontWeight={700}>
                  Schedule Interview
                </Typography>
              </Stack>
              <IconButton onClick={handleClose} size="small">
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>

          {/* Stepper */}
          <Box sx={{ px: 3 }}>
            <StepperContainer>
              <Stepper activeStep={activeStep}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </StepperContainer>
          </Box>

          {/* Content */}
          <DialogContent sx={{ px: 3 }}>
            {/* Step 0: Basic Info */}
            {activeStep === 0 && (
              <Stack spacing={3}>
                {/* Candidate Selection */}
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Candidate Information
                  </Typography>
                  <FormControl fullWidth error={!!errors.candidate}>
                    <InputLabel>Select Candidate</InputLabel>
                    <Select
                      value={formData.candidate || ''}
                      onChange={(e) => handleChange('candidate', e.target.value)}
                      label="Select Candidate"
                    >
                      {mockCandidates.map((candidate) => (
                        <MenuItem key={candidate.id} value={candidate.id}>
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {candidate.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {candidate.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {candidate.position}
                              </Typography>
                            </Box>
                          </Stack>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {selectedCandidate && (
                    <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.info.main, 0.05), borderRadius: 2 }}>
                      <Stack spacing={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2">{selectedCandidate.email}</Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2">{selectedCandidate.phone}</Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  )}
                </SectionCard>

                {/* Interview Type */}
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Interview Type
                  </Typography>
                  <FormControl fullWidth error={!!errors.interviewType}>
                    <RadioGroup
                      value={formData.interviewType}
                      onChange={(e) => handleChange('interviewType', e.target.value)}
                    >
                      <Grid container spacing={2}>
                        {interviewTypes.map((type) => (
                          <Grid item xs={12} sm={6} key={type.value}>
                            <Paper
                              sx={{
                                p: 2,
                                cursor: 'pointer',
                                border: `2px solid ${
                                  formData.interviewType === type.value
                                    ? theme.palette.primary.main
                                    : alpha(theme.palette.divider, 0.1)
                                }`,
                                bgcolor:
                                  formData.interviewType === type.value
                                    ? alpha(theme.palette.primary.main, 0.05)
                                    : 'transparent',
                                borderRadius: 2,
                                transition: 'all 0.2s',
                                '&:hover': {
                                  borderColor: theme.palette.primary.main,
                                },
                              }}
                              onClick={() => handleChange('interviewType', type.value)}
                            >
                              <FormControlLabel
                                value={type.value}
                                control={<Radio />}
                                label={
                                  <Stack direction="row" alignItems="center" spacing={1}>
                                    {type.icon}
                                    <Typography fontWeight={600}>{type.label}</Typography>
                                  </Stack>
                                }
                              />
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </RadioGroup>
                  </FormControl>
                </SectionCard>
              </Stack>
            )}

            {/* Step 1: Schedule */}
            {activeStep === 1 && (
              <Stack spacing={3}>
                {/* Date & Time */}
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Date & Time
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <DatePicker
                        label="Interview Date"
                        value={formData.date}
                        onChange={(newValue) => handleChange('date', newValue)}
                        minDate={new Date()}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            error={!!errors.date}
                            helperText={errors.date}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TimePicker
                        label="Start Time"
                        value={formData.startTime}
                        onChange={(newValue) => handleChange('startTime', newValue)}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            fullWidth
                            error={!!errors.startTime}
                            helperText={errors.startTime}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        label="Duration (minutes)"
                        type="number"
                        value={formData.duration}
                        onChange={(e) => handleChange('duration', parseInt(e.target.value))}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <DurationIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                  </Grid>
                </SectionCard>

                {/* Meeting Platform */}
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Meeting Details
                  </Typography>
                  <Stack spacing={2}>
                    <FormControl fullWidth error={!!errors.meetingPlatform}>
                      <InputLabel>Meeting Platform</InputLabel>
                      <Select
                        value={formData.meetingPlatform}
                        onChange={(e) => handleChange('meetingPlatform', e.target.value)}
                        label="Meeting Platform"
                      >
                        {meetingPlatforms.map((platform) => (
                          <MenuItem key={platform.value} value={platform.value}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Box
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  bgcolor: platform.color,
                                }}
                              />
                              <Typography>{platform.label}</Typography>
                            </Stack>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {formData.meetingPlatform && formData.meetingPlatform !== 'in-person' && (
                      <TextField
                        fullWidth
                        label="Meeting Link"
                        value={formData.meetingLink}
                        onChange={(e) => handleChange('meetingLink', e.target.value)}
                        error={!!errors.meetingLink}
                        helperText={errors.meetingLink}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <LinkIcon />
                            </InputAdornment>
                          ),
                        }}
                        placeholder="https://meet.google.com/..."
                      />
                    )}

                    {formData.meetingPlatform === 'in-person' && (
                      <TextField
                        fullWidth
                        label="Location"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <LocationIcon />
                            </InputAdornment>
                          ),
                        }}
                        placeholder="Conference Room A, 5th Floor"
                      />
                    )}
                  </Stack>
                </SectionCard>
              </Stack>
            )}

            {/* Step 2: Interviewers */}
            {activeStep === 2 && (
              <Stack spacing={3}>
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Select Interviewers
                  </Typography>
                  {errors.interviewers && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                      {errors.interviewers}
                    </Alert>
                  )}
                  <Grid container spacing={2}>
                    {mockInterviewers.map((interviewer) => (
                      <Grid item xs={12} sm={6} key={interviewer.id}>
                        <InterviewerCard
                          selected={formData.interviewers.includes(interviewer.id)}
                          onClick={() => handleInterviewerToggle(interviewer.id)}
                        >
                          <Stack direction="row" alignItems="center" spacing={2}>
                            <Checkbox
                              checked={formData.interviewers.includes(interviewer.id)}
                              onChange={() => handleInterviewerToggle(interviewer.id)}
                            />
                            <Avatar sx={{ width: 48, height: 48 }}>
                              {interviewer.name.charAt(0)}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="body1" fontWeight={700}>
                                {interviewer.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {interviewer.role}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" display="block">
                                {interviewer.department}
                              </Typography>
                            </Box>
                          </Stack>
                        </InterviewerCard>
                      </Grid>
                    ))}
                  </Grid>
                </SectionCard>
              </Stack>
            )}

            {/* Step 3: Details */}
            {activeStep === 3 && (
              <Stack spacing={3}>
                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Additional Details
                  </Typography>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      label="Interview Description"
                      multiline
                      rows={3}
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder="Brief description of what will be covered in this interview..."
                    />
                    <TextField
                      fullWidth
                      label="Internal Notes"
                      multiline
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      placeholder="Internal notes (not visible to candidate)..."
                    />
                  </Stack>
                </SectionCard>

                <SectionCard>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Notification Settings
                  </Typography>
                  <Stack spacing={2}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formData.sendInvite}
                          onChange={(e) => handleChange('sendInvite', e.target.checked)}
                        />
                      }
                      label="Send calendar invite to candidate"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formData.sendReminder}
                          onChange={(e) => handleChange('sendReminder', e.target.checked)}
                        />
                      }
                      label="Send reminder notification"
                    />
                    {formData.sendReminder && (
                      <TextField
                        fullWidth
                        select
                        label="Reminder Time"
                        value={formData.reminderTime}
                        onChange={(e) => handleChange('reminderTime', e.target.value)}
                      >
                        <MenuItem value={15}>15 minutes before</MenuItem>
                        <MenuItem value={30}>30 minutes before</MenuItem>
                        <MenuItem value={60}>1 hour before</MenuItem>
                        <MenuItem value={1440}>1 day before</MenuItem>
                      </TextField>
                    )}
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formData.recordInterview}
                          onChange={(e) => handleChange('recordInterview', e.target.checked)}
                        />
                      }
                      label="Record interview (requires consent)"
                    />
                  </Stack>
                </SectionCard>
              </Stack>
            )}

            {/* Step 4: Review */}
            {activeStep === 4 && (
              <Stack spacing={3}>
                <Alert severity="info" icon={<InfoIcon />}>
                  Please review all details before scheduling the interview
                </Alert>

                {/* Candidate Info */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Candidate
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar sx={{ width: 56, height: 56 }}>
                        {selectedCandidate?.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="h6">{selectedCandidate?.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {selectedCandidate?.position}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {selectedCandidate?.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Interview Details */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Interview Details
                    </Typography>
                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={2}>
                        <JobIcon color="action" />
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Type
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {interviewTypes.find(t => t.value === formData.interviewType)?.label}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={2}>
                        <CalendarIcon color="action" />
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Date & Time
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {formData.date?.toLocaleDateString()} at{' '}
                            {formData.startTime?.toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={2}>
                        <DurationIcon color="action" />
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Duration
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {formData.duration} minutes
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={2}>
                        {formData.meetingPlatform === 'in-person' ? (
                          <LocationIcon color="action" />
                        ) : (
                          <VideoIcon color="action" />
                        )}
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Platform
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {meetingPlatforms.find(p => p.value === formData.meetingPlatform)?.label}
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Interviewers */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Interviewers ({selectedInterviewers.length})
                    </Typography>
                    <Stack spacing={1.5}>
                      {selectedInterviewers.map((interviewer) => (
                        <Stack key={interviewer.id} direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ width: 40, height: 40 }}>
                            {interviewer.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {interviewer.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {interviewer.role}
                            </Typography>
                          </Box>
                        </Stack>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            )}
          </DialogContent>

          {/* Actions */}
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose}>Cancel</Button>
            {activeStep > 0 && (
              <Button onClick={handleBack} startIcon={<BackIcon />}>
                Back
              </Button>
            )}
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={handleNext} endIcon={<NextIcon />}>
                Next
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleSave}
                startIcon={<SaveIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                Schedule Interview
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default InterviewSetupModal;