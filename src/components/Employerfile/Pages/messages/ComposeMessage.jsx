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
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Divider,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  Autocomplete,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  Collapse,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Send,
  Close,
  AttachFile,
  Image,
  InsertEmoticon,
  Schedule,
  Save,
  Delete,
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  Link as LinkIcon,
  Code,
  FormatQuote,
  Person,
  Group,
  Add,
  Remove,
  Star,
  Flag,
  Label,
  Refresh,
  Template,
  Visibility,
  PersonAdd,
  Email,
  Subject,
  Description,
  ExpandMore,
  ExpandLess,
  CheckCircle,
  Info,
  Warning,
  PriorityHigh,
  AttachMoney,
  Event,
  AccessTime,
  Draft,
  Folder,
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
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const ComposeCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const EditorToolbar = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderBottom: '1px solid',
  borderColor: theme.palette.divider,
  display: 'flex',
  gap: theme.spacing(1),
  flexWrap: 'wrap',
}));

const TemplateCard = styled(Card)(({ theme }) => ({
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    borderColor: theme.palette.primary.main,
  },
}));

const ComposeMessage = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [recipients, setRecipients] = useState([]);
  const [ccRecipients, setCcRecipients] = useState([]);
  const [bccRecipients, setBccRecipients] = useState([]);
  const [showCC, setShowCC] = useState(false);
  const [showBCC, setShowBCC] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState('normal');
  const [scheduledDate, setScheduledDate] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [templateDialog, setTemplateDialog] = useState(false);
  const [scheduleDialog, setScheduleDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [saveDraftDialog, setSaveDraftDialog] = useState(false);

  // Mock Candidates Data
  const candidatesList = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', avatar: 'SJ', role: 'Frontend Developer' },
    { id: 2, name: 'Michael Chen', email: 'michael.c@email.com', avatar: 'MC', role: 'Product Manager' },
    { id: 3, name: 'Emily Davis', email: 'emily.d@email.com', avatar: 'ED', role: 'UX Designer' },
    { id: 4, name: 'James Wilson', email: 'james.w@email.com', avatar: 'JW', role: 'Data Scientist' },
    { id: 5, name: 'Olivia Martinez', email: 'olivia.m@email.com', avatar: 'OM', role: 'Marketing Manager' },
    { id: 6, name: 'Robert Taylor', email: 'robert.t@email.com', avatar: 'RT', role: 'Backend Developer' },
    { id: 7, name: 'Jennifer Lee', email: 'jennifer.l@email.com', avatar: 'JL', role: 'DevOps Engineer' },
    { id: 8, name: 'David Brown', email: 'david.b@email.com', avatar: 'DB', role: 'Sales Manager' },
  ];

  // Message Templates
  const templates = [
    {
      id: 1,
      name: 'Interview Invitation',
      subject: 'Interview Invitation - {{Position}}',
      body: 'Dear {{Name}},\n\nWe are pleased to invite you for an interview for the position of {{Position}}.\n\nInterview Details:\nDate: {{Date}}\nTime: {{Time}}\nLocation: {{Location}}\n\nPlease confirm your attendance.\n\nBest regards,\n{{Company}}',
      category: 'Interview',
    },
    {
      id: 2,
      name: 'Application Received',
      subject: 'Application Received - {{Position}}',
      body: 'Dear {{Name}},\n\nThank you for applying to the {{Position}} position at {{Company}}.\n\nWe have received your application and will review it carefully. We will contact you if your qualifications match our requirements.\n\nBest regards,\n{{Company}} Hiring Team',
      category: 'Application',
    },
    {
      id: 3,
      name: 'Offer Letter',
      subject: 'Job Offer - {{Position}}',
      body: 'Dear {{Name}},\n\nWe are delighted to extend an offer for the position of {{Position}} at {{Company}}.\n\nOffer Details:\nPosition: {{Position}}\nSalary: {{Salary}}\nStart Date: {{StartDate}}\n\nPlease review the attached offer letter and let us know your decision.\n\nCongratulations!\n{{Company}}',
      category: 'Offer',
    },
    {
      id: 4,
      name: 'Follow-up',
      subject: 'Following Up - {{Position}}',
      body: 'Dear {{Name}},\n\nI wanted to follow up regarding your application for the {{Position}} role.\n\nWe are very interested in your profile and would like to move forward with the next steps.\n\nAre you available for a call this week?\n\nBest regards,\n{{Company}}',
      category: 'Follow-up',
    },
    {
      id: 5,
      name: 'Rejection',
      subject: 'Update on Your Application',
      body: 'Dear {{Name}},\n\nThank you for your interest in the {{Position}} position at {{Company}}.\n\nAfter careful consideration, we have decided to move forward with other candidates whose experience more closely aligns with our current needs.\n\nWe appreciate your time and wish you the best in your job search.\n\nBest regards,\n{{Company}} Hiring Team',
      category: 'Rejection',
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  const handleSend = () => {
    if (recipients.length === 0) {
      alert('Please add at least one recipient');
      return;
    }
    if (!subject.trim()) {
      alert('Please add a subject');
      return;
    }
    if (!message.trim()) {
      alert('Please add a message');
      return;
    }

    // Send message logic
    console.log('Sending message:', {
      recipients,
      ccRecipients,
      bccRecipients,
      subject,
      message,
      priority,
      attachments,
      scheduledDate,
    });
    alert('Message sent successfully!');
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...');
    setSaveDraftDialog(true);
  };

  const handleTemplateSelect = (template) => {
    setSubject(template.subject);
    setMessage(template.body);
    setTemplateDialog(false);
  };

  const handleFileAttach = (event) => {
    const files = Array.from(event.target.files || []);
    const newAttachments = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
    }));
    setAttachments([...attachments, ...newAttachments]);
  };

  const handleRemoveAttachment = (id) => {
    setAttachments(attachments.filter((att) => att.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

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
            Loading Compose...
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
            <Link href="/messages" underline="hover" color="inherit">
              Messages
            </Link>
            <Typography color="text.primary">Compose Message</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                Compose Message
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Create and send messages to candidates
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                startIcon={<Template />}
                onClick={() => setTemplateDialog(true)}
                sx={{
                  borderColor: '#fff',
                  color: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Templates
              </Button>
              <Button
                variant="outlined"
                startIcon={<Visibility />}
                onClick={() => setPreviewDialog(true)}
                sx={{
                  borderColor: '#fff',
                  color: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Preview
              </Button>
            </Stack>
          </Stack>
        </HeaderCard>

        <Grid container spacing={3}>
          {/* Compose Form */}
          <Grid item xs={12} lg={8}>
            <ComposeCard>
              <Stack spacing={3}>
                {/* Recipients */}
                <Box>
                  <Autocomplete
                    multiple
                    options={candidatesList}
                    getOptionLabel={(option) => option.name}
                    value={recipients}
                    onChange={(event, newValue) => setRecipients(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="To"
                        placeholder="Add recipients..."
                        InputProps={{
                          ...params.InputProps,
                          startAdornment: (
                            <>
                              <InputAdornment position="start">
                                <Person />
                              </InputAdornment>
                              {params.InputProps.startAdornment}
                            </>
                          ),
                        }}
                      />
                    )}
                    renderOption={(props, option) => (
                      <li {...props}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: alpha('#667eea', 0.1),
                              color: '#667eea',
                              fontSize: '0.875rem',
                              fontWeight: 700,
                            }}
                          >
                            {option.avatar}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {option.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {option.email} • {option.role}
                            </Typography>
                          </Box>
                        </Stack>
                      </li>
                    )}
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => (
                        <Chip
                          avatar={
                            <Avatar
                              sx={{
                                bgcolor: alpha('#667eea', 0.1),
                                color: '#667eea',
                                fontSize: '0.75rem',
                              }}
                            >
                              {option.avatar}
                            </Avatar>
                          }
                          label={option.name}
                          {...getTagProps({ index })}
                        />
                      ))
                    }
                  />
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    {!showCC && (
                      <Button
                        size="small"
                        startIcon={<Add />}
                        onClick={() => setShowCC(true)}
                      >
                        Add CC
                      </Button>
                    )}
                    {!showBCC && (
                      <Button
                        size="small"
                        startIcon={<Add />}
                        onClick={() => setShowBCC(true)}
                      >
                        Add BCC
                      </Button>
                    )}
                  </Stack>
                </Box>

                {/* CC Field */}
                <Collapse in={showCC}>
                  <Autocomplete
                    multiple
                    options={candidatesList}
                    getOptionLabel={(option) => option.name}
                    value={ccRecipients}
                    onChange={(event, newValue) => setCcRecipients(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="CC"
                        placeholder="Add CC recipients..."
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <>
                              {params.InputProps.endAdornment}
                              <IconButton size="small" onClick={() => setShowCC(false)}>
                                <Remove />
                              </IconButton>
                            </>
                          ),
                        }}
                      />
                    )}
                  />
                </Collapse>

                {/* BCC Field */}
                <Collapse in={showBCC}>
                  <Autocomplete
                    multiple
                    options={candidatesList}
                    getOptionLabel={(option) => option.name}
                    value={bccRecipients}
                    onChange={(event, newValue) => setBccRecipients(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="BCC"
                        placeholder="Add BCC recipients..."
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <>
                              {params.InputProps.endAdornment}
                              <IconButton size="small" onClick={() => setShowBCC(false)}>
                                <Remove />
                              </IconButton>
                            </>
                          ),
                        }}
                      />
                    )}
                  />
                </Collapse>

                {/* Subject */}
                <TextField
                  fullWidth
                  label="Subject"
                  placeholder="Enter subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Subject />
                      </InputAdornment>
                    ),
                  }}
                />

                {/* Message Editor */}
                <Box>
                  <EditorToolbar>
                    <Tooltip title="Bold">
                      <IconButton size="small">
                        <FormatBold />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Italic">
                      <IconButton size="small">
                        <FormatItalic />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Underline">
                      <IconButton size="small">
                        <FormatUnderlined />
                      </IconButton>
                    </Tooltip>
                    <Divider orientation="vertical" flexItem />
                    <Tooltip title="Bullet List">
                      <IconButton size="small">
                        <FormatListBulleted />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Numbered List">
                      <IconButton size="small">
                        <FormatListNumbered />
                      </IconButton>
                    </Tooltip>
                    <Divider orientation="vertical" flexItem />
                    <Tooltip title="Insert Link">
                      <IconButton size="small">
                        <LinkIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Insert Code">
                      <IconButton size="small">
                        <Code />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Quote">
                      <IconButton size="small">
                        <FormatQuote />
                      </IconButton>
                    </Tooltip>
                    <Divider orientation="vertical" flexItem />
                    <Tooltip title="Insert Emoji">
                      <IconButton size="small">
                        <InsertEmoticon />
                      </IconButton>
                    </Tooltip>
                  </EditorToolbar>
                  <TextField
                    fullWidth
                    multiline
                    rows={12}
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '0 0 8px 8px',
                      },
                    }}
                  />
                </Box>

                {/* Attachments */}
                {attachments.length > 0 && (
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                      Attachments ({attachments.length})
                    </Typography>
                    <Stack spacing={1}>
                      {attachments.map((attachment) => (
                        <Paper
                          key={attachment.id}
                          sx={{
                            p: 1.5,
                            borderRadius: '8px',
                            border: '1px solid',
                            borderColor: 'divider',
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={1} alignItems="center">
                              <AttachFile sx={{ fontSize: 20, color: 'text.secondary' }} />
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {attachment.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {formatFileSize(attachment.size)}
                                </Typography>
                              </Box>
                            </Stack>
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveAttachment(attachment.id)}
                            >
                              <Close />
                            </IconButton>
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </Box>
                )}

                <Divider />

                {/* Actions */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1}>
                    <input
                      type="file"
                      multiple
                      hidden
                      id="file-upload"
                      onChange={handleFileAttach}
                    />
                    <label htmlFor="file-upload">
                      <Button
                        component="span"
                        variant="outlined"
                        startIcon={<AttachFile />}
                      >
                        Attach
                      </Button>
                    </label>
                    <Button
                      variant="outlined"
                      startIcon={<Schedule />}
                      onClick={() => setScheduleDialog(true)}
                    >
                      Schedule
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<Save />}
                      onClick={handleSaveDraft}
                    >
                      Save Draft
                    </Button>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      startIcon={<Close />}
                      component={Link}
                      href="/messages"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<Send />}
                      onClick={handleSend}
                    >
                      Send Message
                    </Button>
                  </Stack>
                </Stack>
              </Stack>
            </ComposeCard>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            {/* Message Options */}
            <ComposeCard sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Message Options
              </Typography>
              <Stack spacing={2}>
                <FormControl fullWidth>
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={priority}
                    label="Priority"
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <MenuItem value="low">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Flag sx={{ fontSize: 20, color: 'info.main' }} />
                        <Typography>Low Priority</Typography>
                      </Stack>
                    </MenuItem>
                    <MenuItem value="normal">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Flag sx={{ fontSize: 20, color: 'text.secondary' }} />
                        <Typography>Normal Priority</Typography>
                      </Stack>
                    </MenuItem>
                    <MenuItem value="high">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Flag sx={{ fontSize: 20, color: 'warning.main' }} />
                        <Typography>High Priority</Typography>
                      </Stack>
                    </MenuItem>
                    <MenuItem value="urgent">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <PriorityHigh sx={{ fontSize: 20, color: 'error.main' }} />
                        <Typography>Urgent</Typography>
                      </Stack>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </ComposeCard>

            {/* Quick Stats */}
            <ComposeCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Message Stats
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Recipients
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {recipients.length + ccRecipients.length + bccRecipients.length}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Characters
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {message.length}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Words
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {message.trim() ? message.trim().split(/\s+/).length : 0}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Attachments
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {attachments.length}
                  </Typography>
                </Stack>
              </Stack>
            </ComposeCard>
          </Grid>
        </Grid>

        {/* Templates Dialog */}
        <Dialog
          open={templateDialog}
          onClose={() => setTemplateDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Message Templates
              </Typography>
              <IconButton onClick={() => setTemplateDialog(false)}>
                <Close />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              {templates.map((template) => (
                <Grid item xs={12} sm={6} key={template.id}>
                  <TemplateCard onClick={() => handleTemplateSelect(template)}>
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {template.name}
                        </Typography>
                        <Chip label={template.category} size="small" color="primary" />
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {template.subject}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </TemplateCard>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
        </Dialog>

        {/* Schedule Dialog */}
        <Dialog
          open={scheduleDialog}
          onClose={() => setScheduleDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Schedule Message
              </Typography>
              <IconButton onClick={() => setScheduleDialog(false)}>
                <Close />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Schedule Date & Time"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <Alert severity="info" icon={<Info />}>
                The message will be sent automatically at the scheduled time
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setScheduleDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => {
                setScheduleDialog(false);
                alert('Message scheduled successfully!');
              }}
            >
              Schedule
            </Button>
          </DialogActions>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog
          open={previewDialog}
          onClose={() => setPreviewDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Message Preview
              </Typography>
              <IconButton onClick={() => setPreviewDialog(false)}>
                <Close />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: alpha('#667eea', 0.02) }}>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    To:
                  </Typography>
                  <Typography variant="body2">
                    {recipients.map((r) => r.name).join(', ') || 'No recipients'}
                  </Typography>
                </Box>
                {ccRecipients.length > 0 && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      CC:
                    </Typography>
                    <Typography variant="body2">
                      {ccRecipients.map((r) => r.name).join(', ')}
                    </Typography>
                  </Box>
                )}
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Subject:
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {subject || 'No subject'}
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {message || 'No message content'}
                  </Typography>
                </Box>
                {attachments.length > 0 && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Attachments:
                    </Typography>
                    <Stack spacing={1} sx={{ mt: 1 }}>
                      {attachments.map((att) => (
                        <Chip key={att.id} label={att.name} size="small" />
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Paper>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setPreviewDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Save Draft Dialog */}
        <Dialog
          open={saveDraftDialog}
          onClose={() => setSaveDraftDialog(false)}
          maxWidth="xs"
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogContent sx={{ textAlign: 'center', py: 4 }}>
            <CheckCircle sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Draft Saved
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your message has been saved as a draft
            </Typography>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
            <Button
              variant="contained"
              onClick={() => setSaveDraftDialog(false)}
            >
              Continue Editing
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </PageContainer>
  );
};

export default ComposeMessage;