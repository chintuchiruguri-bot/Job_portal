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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Autocomplete,
  AvatarGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack,
  ArrowForward,
  Save,
  Send,
  CheckCircle,
  Cancel,
  Event,
  Schedule,
  VideoCall,
  Call,
  Person,
  Group,
  Business,
  LocationOn,
  AccessTime,
  CalendarToday,
  Today,
  Assignment,
  Description,
  Email,
  Phone,
  Link as LinkIcon,
  ContentCopy,
  Notifications,
  AttachFile,
  Add,
  Close,
  Info,
  Warning,
  Error as ErrorIcon,
  Settings,
  Refresh,
  Launch,
  InsertLink,
  AutoAwesome,
  SmartToy,
  Psychology,
  Code,
  Timer,
  DateRange,
} from '@mui/icons-material';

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
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StepCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const SelectionCard = styled(Card)(({ theme, selected }) => ({
  borderRadius: '12px',
  cursor: 'pointer',
  border: `2px solid ${selected ? theme.palette.primary.main : 'transparent'}`,
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.05) : theme.palette.background.paper,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

const CreateInterview = () => {
  // State Management
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [confirmDialog, setConfirmDialog] = useState(false);
  
  // Form Data
  const [formData, setFormData] = useState({
    // Step 1: Candidate Selection
    candidate: null,
    job: null,
    
    // Step 2: Interview Details
    interviewType: '',
    interviewRound: 1,
    duration: 60,
    templateId: null,
    
    // Step 3: Scheduling
    date: '',
    time: '',
    timezone: 'America/Los_Angeles',
    
    // Step 4: Interviewer & Location
    interviewer: null,
    additionalInterviewers: [],
    locationType: '',
    location: '',
    meetingLink: '',
    
    // Step 5: Additional Details
    agenda: '',
    preparationNotes: '',
    candidateInstructions: '',
    sendReminders: true,
    reminderTime: 24,
    attachments: [],
  });

  // Mock Data
  const candidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      avatar: 'SJ',
      jobTitle: 'Product Manager',
      currentStage: 'Technical Interview',
      matchScore: 95,
      lastInterview: new Date('2025-11-10'),
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 345-6789',
      avatar: 'MC',
      jobTitle: 'Senior Full Stack Developer',
      currentStage: 'Final Interview',
      matchScore: 98,
      lastInterview: new Date('2025-11-12'),
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 456-7890',
      avatar: 'ED',
      jobTitle: 'UX/UI Designer',
      currentStage: 'Phone Screening',
      matchScore: 88,
      lastInterview: null,
    },
  ];

  const jobs = [
    { id: 1, title: 'Senior Full Stack Developer', department: 'Engineering' },
    { id: 2, title: 'Product Manager', department: 'Product' },
    { id: 3, title: 'UX/UI Designer', department: 'Design' },
    { id: 4, title: 'Data Scientist', department: 'Data' },
  ];

  const interviewTypes = [
    { id: 'phone', name: 'Phone Screening', icon: <Call />, duration: 30 },
    { id: 'video', name: 'Video Interview', icon: <VideoCall />, duration: 60 },
    { id: 'technical', name: 'Technical Round', icon: <Code />, duration: 90 },
    { id: 'behavioral', name: 'Behavioral Interview', icon: <Psychology />, duration: 60 },
    { id: 'onsite', name: 'Onsite Interview', icon: <Business />, duration: 120 },
    { id: 'final', name: 'Final Round', icon: <CheckCircle />, duration: 45 },
  ];

  const templates = [
    { id: 1, name: 'Full Stack Developer - Technical', questionCount: 15, duration: 90 },
    { id: 2, name: 'Product Manager - Strategic', questionCount: 12, duration: 60 },
    { id: 3, name: 'UX Designer - Portfolio Review', questionCount: 10, duration: 60 },
  ];

  const interviewers = [
    { id: 1, name: 'David Lee', role: 'Senior Engineer', email: 'david.l@company.com', avatar: 'DL' },
    { id: 2, name: 'Jennifer Martinez', role: 'Product Manager', email: 'jennifer.m@company.com', avatar: 'JM' },
    { id: 3, name: 'Robert Anderson', role: 'Engineering Manager', email: 'robert.a@company.com', avatar: 'RA' },
    { id: 4, name: 'Sarah Williams', role: 'HR Lead', email: 'sarah.w@company.com', avatar: 'SW' },
  ];

  const steps = [
    'Select Candidate',
    'Interview Details',
    'Schedule',
    'Interviewer & Location',
    'Additional Details',
    'Review & Confirm',
  ];

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const validateStep = (step) => {
    switch (step) {
      case 0:
        return formData.candidate && formData.job;
      case 1:
        return formData.interviewType && formData.duration;
      case 2:
        return formData.date && formData.time;
      case 3:
        return formData.interviewer && formData.locationType;
      case 4:
        return true; // Optional step
      default:
        return true;
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setConfirmDialog(true);
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const generateMeetingLink = () => {
    const randomId = Math.random().toString(36).substring(7);
    const link = `https://meet.company.com/${randomId}`;
    handleInputChange('meetingLink', link);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Select Candidate & Job Position
            </Typography>

            {/* Candidate Selection */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Select Candidate
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {candidates.map((candidate) => (
                <Grid item xs={12} md={6} key={candidate.id}>
                  <SelectionCard
                    selected={formData.candidate?.id === candidate.id}
                    onClick={() => handleInputChange('candidate', candidate)}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha('#667eea', 0.1),
                            color: '#667eea',
                            fontWeight: 700,
                          }}
                        >
                          {candidate.avatar}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {candidate.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {candidate.email}
                          </Typography>
                          <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                            {candidate.jobTitle}
                          </Typography>
                        </Box>
                        <Stack spacing={0.5} alignItems="flex-end">
                          <Chip
                            label={`${candidate.matchScore}% Match`}
                            size="small"
                            color="success"
                          />
                          <Chip
                            label={candidate.currentStage}
                            size="small"
                            variant="outlined"
                          />
                        </Stack>
                      </Stack>
                    </CardContent>
                  </SelectionCard>
                </Grid>
              ))}
            </Grid>

            {/* Job Selection */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Job Position
            </Typography>
            <FormControl fullWidth>
              <InputLabel>Select Job</InputLabel>
              <Select
                value={formData.job?.id || ''}
                label="Select Job"
                onChange={(e) => {
                  const job = jobs.find(j => j.id === e.target.value);
                  handleInputChange('job', job);
                }}
              >
                {jobs.map((job) => (
                  <MenuItem key={job.id} value={job.id}>
                    {job.title} - {job.department}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </StepCard>
        );

      case 1:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Interview Details
            </Typography>

            {/* Interview Type */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Interview Type
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {interviewTypes.map((type) => (
                <Grid item xs={12} sm={6} md={4} key={type.id}>
                  <SelectionCard
                    selected={formData.interviewType === type.id}
                    onClick={() => {
                      handleInputChange('interviewType', type.id);
                      handleInputChange('duration', type.duration);
                    }}
                  >
                    <CardContent>
                      <Stack spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            bgcolor: alpha('#667eea', 0.1),
                            color: '#667eea',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {type.icon}
                        </Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, textAlign: 'center' }}>
                          {type.name}
                        </Typography>
                        <Chip label={`${type.duration} mins`} size="small" />
                      </Stack>
                    </CardContent>
                  </SelectionCard>
                </Grid>
              ))}
            </Grid>

            {/* Interview Round */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Interview Round"
                  value={formData.interviewRound}
                  onChange={(e) => handleInputChange('interviewRound', parseInt(e.target.value))}
                  InputProps={{ inputProps: { min: 1, max: 10 } }}
                  helperText="Which round is this in the interview process?"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Duration (minutes)"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                  InputProps={{ inputProps: { min: 15, max: 180 } }}
                />
              </Grid>
            </Grid>

            {/* Template Selection */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Interview Template (Optional)
            </Typography>
            <FormControl fullWidth>
              <InputLabel>Select Template</InputLabel>
              <Select
                value={formData.templateId || ''}
                label="Select Template"
                onChange={(e) => handleInputChange('templateId', e.target.value)}
              >
                <MenuItem value="">
                  <em>None - Create Custom Interview</em>
                </MenuItem>
                {templates.map((template) => (
                  <MenuItem key={template.id} value={template.id}>
                    {template.name} ({template.questionCount} questions, {template.duration}m)
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </StepCard>
        );

      case 2:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Schedule Interview
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Interview Date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: new Date().toISOString().split('T')[0] }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="time"
                  label="Interview Time"
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Timezone</InputLabel>
                  <Select
                    value={formData.timezone}
                    label="Timezone"
                    onChange={(e) => handleInputChange('timezone', e.target.value)}
                  >
                    <MenuItem value="America/Los_Angeles">Pacific Time (PT)</MenuItem>
                    <MenuItem value="America/Denver">Mountain Time (MT)</MenuItem>
                    <MenuItem value="America/Chicago">Central Time (CT)</MenuItem>
                    <MenuItem value="America/New_York">Eastern Time (ET)</MenuItem>
                    <MenuItem value="UTC">UTC</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            {formData.date && formData.time && (
              <Alert severity="info" sx={{ mt: 3 }} icon={<Info />}>
                <AlertTitle>Scheduled Time</AlertTitle>
                The interview is scheduled for <strong>{formData.date} at {formData.time}</strong> ({formData.timezone})
              </Alert>
            )}
          </StepCard>
        );

      case 3:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Interviewer & Location
            </Typography>

            {/* Primary Interviewer */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Primary Interviewer
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {interviewers.map((interviewer) => (
                <Grid item xs={12} sm={6} key={interviewer.id}>
                  <SelectionCard
                    selected={formData.interviewer?.id === interviewer.id}
                    onClick={() => handleInputChange('interviewer', interviewer)}
                  >
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: alpha('#667eea', 0.1),
                            color: '#667eea',
                            fontWeight: 700,
                          }}
                        >
                          {interviewer.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {interviewer.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {interviewer.role}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" display="block">
                            {interviewer.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </SelectionCard>
                </Grid>
              ))}
            </Grid>

            {/* Additional Interviewers */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Additional Interviewers (Optional)
            </Typography>
            <Autocomplete
              multiple
              options={interviewers.filter(i => i.id !== formData.interviewer?.id)}
              getOptionLabel={(option) => option.name}
              value={formData.additionalInterviewers}
              onChange={(e, newValue) => handleInputChange('additionalInterviewers', newValue)}
              renderInput={(params) => (
                <TextField {...params} placeholder="Add more interviewers..." />
              )}
              sx={{ mb: 4 }}
            />

            {/* Location Type */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Location Type
            </Typography>
            <RadioGroup
              value={formData.locationType}
              onChange={(e) => handleInputChange('locationType', e.target.value)}
            >
              <FormControlLabel
                value="video"
                control={<Radio />}
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <VideoCall />
                    <Typography>Video Call</Typography>
                  </Stack>
                }
              />
              <FormControlLabel
                value="phone"
                control={<Radio />}
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Call />
                    <Typography>Phone Call</Typography>
                  </Stack>
                }
              />
              <FormControlLabel
                value="onsite"
                control={<Radio />}
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Business />
                    <Typography>On-site</Typography>
                  </Stack>
                }
              />
            </RadioGroup>

            {/* Location Details */}
            {formData.locationType === 'video' && (
              <Box sx={{ mt: 3 }}>
                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Meeting Link"
                    value={formData.meetingLink}
                    onChange={(e) => handleInputChange('meetingLink', e.target.value)}
                    placeholder="https://zoom.us/j/..."
                  />
                  <Button
                    variant="outlined"
                    startIcon={<AutoAwesome />}
                    onClick={generateMeetingLink}
                  >
                    Generate
                  </Button>
                </Stack>
              </Box>
            )}

            {formData.locationType === 'phone' && (
              <TextField
                fullWidth
                label="Phone Number"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="+1 (555) 123-4567"
                sx={{ mt: 3 }}
              />
            )}

            {formData.locationType === 'onsite' && (
              <TextField
                fullWidth
                label="Office Location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="Building A, Conference Room 301"
                sx={{ mt: 3 }}
              />
            )}
          </StepCard>
        );

      case 4:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Additional Details
            </Typography>

            <Stack spacing={3}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Interview Agenda"
                value={formData.agenda}
                onChange={(e) => handleInputChange('agenda', e.target.value)}
                placeholder="Brief overview of what will be covered in the interview..."
              />

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Preparation Notes (For Interviewer)"
                value={formData.preparationNotes}
                onChange={(e) => handleInputChange('preparationNotes', e.target.value)}
                placeholder="Notes for the interviewer on what to focus on..."
              />

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Instructions for Candidate"
                value={formData.candidateInstructions}
                onChange={(e) => handleInputChange('candidateInstructions', e.target.value)}
                placeholder="Any special instructions for the candidate..."
              />

              <Divider />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.sendReminders}
                    onChange={(e) => handleInputChange('sendReminders', e.target.checked)}
                  />
                }
                label="Send reminder notifications"
              />

              {formData.sendReminders && (
                <FormControl fullWidth>
                  <InputLabel>Reminder Time</InputLabel>
                  <Select
                    value={formData.reminderTime}
                    label="Reminder Time"
                    onChange={(e) => handleInputChange('reminderTime', e.target.value)}
                  >
                    <MenuItem value={1}>1 hour before</MenuItem>
                    <MenuItem value={2}>2 hours before</MenuItem>
                    <MenuItem value={6}>6 hours before</MenuItem>
                    <MenuItem value={24}>1 day before</MenuItem>
                    <MenuItem value={48}>2 days before</MenuItem>
                  </Select>
                </FormControl>
              )}
            </Stack>
          </StepCard>
        );

      case 5:
        return (
          <StepCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Review & Confirm
            </Typography>

            <Stack spacing={3}>
              {/* Candidate & Job */}
              <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Candidate & Position
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Candidate
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formData.candidate?.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formData.candidate?.email}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Job Position
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formData.job?.title}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Interview Details */}
              <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Interview Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Type
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {interviewTypes.find(t => t.id === formData.interviewType)?.name}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Duration
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formData.duration} minutes
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Round
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Round {formData.interviewRound}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Schedule */}
              <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Schedule
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {formData.date} at {formData.time}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formData.timezone}
                </Typography>
              </Paper>

              {/* Interviewer & Location */}
              <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Interviewer & Location
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Primary Interviewer
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formData.interviewer?.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formData.interviewer?.role}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formData.locationType === 'video' ? 'Video Call' :
                       formData.locationType === 'phone' ? 'Phone Call' :
                       'On-site'}
                    </Typography>
                    {formData.meetingLink && (
                      <Typography variant="caption" color="primary" sx={{ wordBreak: 'break-all' }}>
                        {formData.meetingLink}
                      </Typography>
                    )}
                    {formData.location && (
                      <Typography variant="caption" color="text.secondary">
                        {formData.location}
                      </Typography>
                    )}
                  </Grid>
                </Grid>
                {formData.additionalInterviewers.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Additional Interviewers
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                      {formData.additionalInterviewers.map((interviewer) => (
                        <Chip
                          key={interviewer.id}
                          label={interviewer.name}
                          size="small"
                          avatar={<Avatar>{interviewer.avatar}</Avatar>}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}
              </Paper>

              {/* Additional Details */}
              {(formData.agenda || formData.sendReminders) && (
                <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: 'background.default' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Additional Details
                  </Typography>
                  {formData.agenda && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" color="text.secondary">
                        Agenda
                      </Typography>
                      <Typography variant="body2">
                        {formData.agenda}
                      </Typography>
                    </Box>
                  )}
                  {formData.sendReminders && (
                    <Chip
                      label={`Reminders will be sent ${formData.reminderTime} hour${formData.reminderTime > 1 ? 's' : ''} before`}
                      size="small"
                      color="success"
                      icon={<Notifications />}
                    />
                  )}
                </Paper>
              )}
            </Stack>
          </StepCard>
        );

      default:
        return null;
    }
  };

  return (
    <PageContainer>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/interviews" underline="hover" color="inherit">
              Interviews
            </Link>
            <Typography color="text.primary">Create Interview</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Schedule New Interview
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Create and schedule a new interview with candidate
              </Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={() => window.history.back()}
              sx={{
                borderColor: '#fff',
                color: '#fff',
                '&:hover': {
                  borderColor: '#fff',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              Back
            </Button>
          </Stack>
        </HeaderCard>

        {/* Stepper */}
        <Paper sx={{ p: 4, borderRadius: '16px', mb: 3 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Step Content */}
        {renderStepContent(activeStep)}

        {/* Navigation Buttons */}
        <Paper sx={{ p: 3, borderRadius: '16px' }}>
          <Stack direction="row" justifyContent="space-between">
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              startIcon={<ArrowBack />}
              size="large"
            >
              Back
            </Button>
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                startIcon={<Save />}
                size="large"
              >
                Save Draft
              </Button>
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : <Send />}
                  size="large"
                >
                  {loading ? 'Scheduling...' : 'Schedule Interview'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={!validateStep(activeStep)}
                  endIcon={<ArrowForward />}
                  size="large"
                >
                  Next
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>
      </Container>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialog}
        onClose={() => setConfirmDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogContent sx={{ textAlign: 'center', py: 4 }}>
          <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
            Interview Scheduled Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            The interview has been scheduled and all participants have been notified.
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="outlined"
              onClick={() => window.location.href = '/interviews/active'}
            >
              View Active Interviews
            </Button>
            <Button
              variant="contained"
              onClick={() => window.location.href = '/dashboard'}
            >
              Back to Dashboard
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
};

export default CreateInterview;