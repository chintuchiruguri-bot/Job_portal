// ================================================================
// JOB ACTIONS COMPONENT
// Action buttons for job listings
// Features: Apply, Save, Share, View, Report, Copy Link, Email
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Stack,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Divider,
  Tooltip,
  Snackbar,
  Alert,
  FormControlLabel,
  Checkbox,
  Paper,
  Chip,
  RadioGroup,
  Radio,
  FormControl,
  FormLabel,
  alpha,
} from '@mui/material';
import {
  Send as ApplyIcon,
  Bookmark as SaveIcon,
  BookmarkBorder as SaveBorderIcon,
  Share as ShareIcon,
  Visibility as ViewIcon,
  MoreVert as MoreIcon,
  Close as CloseIcon,
  Report as ReportIcon,
  Link as LinkIcon,
  Email as EmailIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  WhatsApp as WhatsAppIcon,
  ContentCopy as CopyIcon,
  Check as CheckIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Flag as FlagIcon,
  Archive as ArchiveIcon,
  StarBorder as StarBorderIcon,
  Star as StarIcon,
  OpenInNew as OpenIcon,
  Print as PrintIcon,
  CalendarToday as CalendarIcon,
  Notifications as NotifyIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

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
    error: {
      main: '#ef4444',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Styled Components
const ActionButton = styled(Button)(({ theme }) => ({
  fontWeight: 600,
  borderRadius: 10,
  textTransform: 'none',
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
}));

const JobActions = ({
  jobId,
  jobTitle = 'Job Position',
  companyName = 'Company',
  jobUrl,
  isApplied = false,
  isSaved = false,
  isStarred = false,
  onApply,
  onSave,
  onView,
  onShare,
  onReport,
  layout = 'horizontal', // 'horizontal', 'vertical', 'compact', 'minimal'
  showLabels = true,
  size = 'medium', // 'small', 'medium', 'large'
  primaryAction = 'apply', // 'apply', 'view', 'save'
  variant = 'default', // 'default', 'icon-only', 'text-only'
}) => {
  // State
  const [applied, setApplied] = useState(isApplied);
  const [saved, setSaved] = useState(isSaved);
  const [starred, setStarred] = useState(isStarred);
  const [moreMenuAnchor, setMoreMenuAnchor] = useState(null);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // Apply dialog state
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [applyWithProfile, setApplyWithProfile] = useState(true);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  // Report dialog state
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');

  // Handlers
  const handleApplyClick = () => {
    if (applied) {
      showSnackbar('You have already applied to this job', 'info');
      return;
    }
    setApplyDialogOpen(true);
  };

  const handleConfirmApply = () => {
    setApplied(true);
    setApplyDialogOpen(false);
    showSnackbar('Application submitted successfully!', 'success');
    if (onApply) {
      onApply(jobId, { coverLetter, resume, applyWithProfile });
    }
    // Reset form
    setCoverLetter('');
    setResume(null);
    setAgreedToTerms(false);
  };

  const handleSaveToggle = () => {
    const newSavedState = !saved;
    setSaved(newSavedState);
    showSnackbar(
      newSavedState ? 'Job saved successfully' : 'Job removed from saved',
      'success'
    );
    if (onSave) {
      onSave(jobId, newSavedState);
    }
  };

  const handleStarToggle = () => {
    setStarred(!starred);
    showSnackbar(starred ? 'Removed from favorites' : 'Added to favorites', 'success');
  };

  const handleViewDetails = () => {
    if (onView) {
      onView(jobId);
    } else if (jobUrl) {
      window.open(jobUrl, '_blank');
    }
  };

  const handleShareClick = () => {
    setShareDialogOpen(true);
    handleCloseMoreMenu();
  };

  const handleSocialShare = (platform) => {
    const url = jobUrl || `https://jobs.example.com/job/${jobId}`;
    const text = `Check out this ${jobTitle} position at ${companyName}!`;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      email: `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
    
    if (onShare) {
      onShare(jobId, platform);
    }
    
    showSnackbar(`Shared to ${platform}`, 'success');
    setShareDialogOpen(false);
  };

  const handleCopyLink = () => {
    const url = jobUrl || `https://jobs.example.com/job/${jobId}`;
    navigator.clipboard.writeText(url);
    showSnackbar('Link copied to clipboard!', 'success');
    handleCloseMoreMenu();
  };

  const handleReportClick = () => {
    setReportDialogOpen(true);
    handleCloseMoreMenu();
  };

  const handleSubmitReport = () => {
    if (!reportReason) {
      showSnackbar('Please select a reason for reporting', 'error');
      return;
    }
    
    showSnackbar('Report submitted. Thank you for your feedback.', 'success');
    if (onReport) {
      onReport(jobId, { reason: reportReason, details: reportDetails });
    }
    
    setReportDialogOpen(false);
    setReportReason('');
    setReportDetails('');
  };

  const handleOpenMoreMenu = (event) => {
    setMoreMenuAnchor(event.currentTarget);
  };

  const handleCloseMoreMenu = () => {
    setMoreMenuAnchor(null);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Render functions based on layout and variant
  const renderApplyButton = () => {
    if (variant === 'icon-only') {
      return (
        <Tooltip title={applied ? 'Already Applied' : 'Quick Apply'}>
          <IconButton
            color={applied ? 'success' : 'primary'}
            onClick={handleApplyClick}
            disabled={applied}
            size={size}
          >
            {applied ? <CheckIcon /> : <ApplyIcon />}
          </IconButton>
        </Tooltip>
      );
    }

    return (
      <ActionButton
        variant={applied ? 'outlined' : 'contained'}
        color={applied ? 'success' : 'primary'}
        startIcon={applied ? <CheckIcon /> : <ApplyIcon />}
        onClick={handleApplyClick}
        disabled={applied}
        size={size}
        fullWidth={layout === 'vertical'}
        sx={{
          background: applied
            ? 'transparent'
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        {applied ? 'Applied' : showLabels ? 'Apply Now' : 'Apply'}
      </ActionButton>
    );
  };

  const renderSaveButton = () => {
    if (variant === 'icon-only') {
      return (
        <Tooltip title={saved ? 'Saved' : 'Save Job'}>
          <IconButton
            color={saved ? 'warning' : 'default'}
            onClick={handleSaveToggle}
            size={size}
          >
            {saved ? <SaveIcon /> : <SaveBorderIcon />}
          </IconButton>
        </Tooltip>
      );
    }

    if (variant === 'text-only') {
      return (
        <Button
          variant="text"
          startIcon={saved ? <SaveIcon /> : <SaveBorderIcon />}
          onClick={handleSaveToggle}
          size={size}
          sx={{ color: saved ? 'warning.main' : 'text.secondary' }}
        >
          {saved ? 'Saved' : 'Save'}
        </Button>
      );
    }

    return (
      <ActionButton
        variant="outlined"
        startIcon={saved ? <SaveIcon /> : <SaveBorderIcon />}
        onClick={handleSaveToggle}
        size={size}
        fullWidth={layout === 'vertical'}
        sx={{
          color: saved ? 'warning.main' : 'text.secondary',
          borderColor: saved ? 'warning.main' : 'divider',
        }}
      >
        {saved ? 'Saved' : showLabels ? 'Save Job' : 'Save'}
      </ActionButton>
    );
  };

  const renderViewButton = () => {
    if (variant === 'icon-only') {
      return (
        <Tooltip title="View Details">
          <IconButton onClick={handleViewDetails} size={size}>
            <ViewIcon />
          </IconButton>
        </Tooltip>
      );
    }

    return (
      <ActionButton
        variant="outlined"
        startIcon={<ViewIcon />}
        onClick={handleViewDetails}
        size={size}
        fullWidth={layout === 'vertical'}
      >
        {showLabels ? 'View Details' : 'View'}
      </ActionButton>
    );
  };

  const renderShareButton = () => {
    if (variant === 'icon-only') {
      return (
        <Tooltip title="Share">
          <IconButton onClick={handleShareClick} size={size}>
            <ShareIcon />
          </IconButton>
        </Tooltip>
      );
    }

    return (
      <ActionButton
        variant="outlined"
        startIcon={<ShareIcon />}
        onClick={handleShareClick}
        size={size}
        fullWidth={layout === 'vertical'}
      >
        Share
      </ActionButton>
    );
  };

  const renderMoreButton = () => (
    <Tooltip title="More Actions">
      <IconButton onClick={handleOpenMoreMenu} size={size}>
        <MoreIcon />
      </IconButton>
    </Tooltip>
  );

  // Layout rendering
  const renderActions = () => {
    const spacing = size === 'small' ? 1 : 2;

    if (layout === 'minimal') {
      return (
        <Stack direction="row" spacing={0.5} alignItems="center">
          {renderApplyButton()}
          {renderSaveButton()}
          {renderMoreButton()}
        </Stack>
      );
    }

    if (layout === 'compact') {
      return (
        <Stack direction="row" spacing={1} alignItems="center">
          {renderApplyButton()}
          {renderSaveButton()}
          {renderShareButton()}
          {renderMoreButton()}
        </Stack>
      );
    }

    if (layout === 'vertical') {
      return (
        <Stack spacing={spacing}>
          {renderApplyButton()}
          {renderViewButton()}
          {renderSaveButton()}
          {renderShareButton()}
        </Stack>
      );
    }

    // horizontal (default)
    return (
      <Stack direction="row" spacing={spacing} alignItems="center" flexWrap="wrap">
        {primaryAction === 'apply' && renderApplyButton()}
        {primaryAction === 'view' && renderViewButton()}
        {primaryAction === 'save' && renderSaveButton()}
        {primaryAction !== 'apply' && renderApplyButton()}
        {primaryAction !== 'view' && renderViewButton()}
        {primaryAction !== 'save' && renderSaveButton()}
        {layout !== 'minimal' && renderMoreButton()}
      </Stack>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {renderActions()}

        {/* More Actions Menu */}
        <Menu
          anchorEl={moreMenuAnchor}
          open={Boolean(moreMenuAnchor)}
          onClose={handleCloseMoreMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={handleShareClick}>
            <ListItemIcon>
              <ShareIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share Job</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleCopyLink}>
            <ListItemIcon>
              <CopyIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Copy Link</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleStarToggle}>
            <ListItemIcon>
              {starred ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
            </ListItemIcon>
            <ListItemText>{starred ? 'Remove from Favorites' : 'Add to Favorites'}</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <NotifyIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Set Alert</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <CalendarIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Add Reminder</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <PrintIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Print</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <DownloadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download as PDF</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleReportClick}>
            <ListItemIcon>
              <ReportIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Report Job</ListItemText>
          </MenuItem>
        </Menu>

        {/* Apply Dialog */}
        <Dialog
          open={applyDialogOpen}
          onClose={() => setApplyDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={600}>
                Apply for {jobTitle}
              </Typography>
              <IconButton size="small" onClick={() => setApplyDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Company: <strong>{companyName}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Position: <strong>{jobTitle}</strong>
                </Typography>
              </Box>

              <Divider />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={applyWithProfile}
                    onChange={(e) => setApplyWithProfile(e.target.checked)}
                    defaultChecked
                  />
                }
                label="Apply with my profile (Resume and details will be shared)"
              />

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Cover Letter (Optional)"
                placeholder="Tell the employer why you're a great fit for this role..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />

              <Box>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  Additional Resume (Optional)
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<DownloadIcon />}
                  fullWidth
                >
                  Upload Resume
                  <input
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResume(e.target.files[0])}
                  />
                </Button>
                {resume && (
                  <Chip
                    label={resume.name}
                    onDelete={() => setResume(null)}
                    sx={{ mt: 1 }}
                  />
                )}
              </Box>

              <FormControlLabel
                control={
                  <Checkbox
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    I agree to the terms and conditions and privacy policy
                  </Typography>
                }
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setApplyDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleConfirmApply}
              disabled={!agreedToTerms}
              startIcon={<ApplyIcon />}
            >
              Submit Application
            </Button>
          </DialogActions>
        </Dialog>

        {/* Share Dialog */}
        <Dialog
          open={shareDialogOpen}
          onClose={() => setShareDialogOpen(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={600}>
                Share Job
              </Typography>
              <IconButton size="small" onClick={() => setShareDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Share this job opportunity with your network
            </Typography>
            <Stack spacing={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<LinkedInIcon />}
                onClick={() => handleSocialShare('linkedin')}
                sx={{
                  justifyContent: 'flex-start',
                  color: '#0A66C2',
                  borderColor: alpha('#0A66C2', 0.5),
                  '&:hover': { borderColor: '#0A66C2', bgcolor: alpha('#0A66C2', 0.05) },
                }}
              >
                Share on LinkedIn
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<TwitterIcon />}
                onClick={() => handleSocialShare('twitter')}
                sx={{
                  justifyContent: 'flex-start',
                  color: '#1DA1F2',
                  borderColor: alpha('#1DA1F2', 0.5),
                  '&:hover': { borderColor: '#1DA1F2', bgcolor: alpha('#1DA1F2', 0.05) },
                }}
              >
                Share on Twitter
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FacebookIcon />}
                onClick={() => handleSocialShare('facebook')}
                sx={{
                  justifyContent: 'flex-start',
                  color: '#1877F2',
                  borderColor: alpha('#1877F2', 0.5),
                  '&:hover': { borderColor: '#1877F2', bgcolor: alpha('#1877F2', 0.05) },
                }}
              >
                Share on Facebook
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<WhatsAppIcon />}
                onClick={() => handleSocialShare('whatsapp')}
                sx={{
                  justifyContent: 'flex-start',
                  color: '#25D366',
                  borderColor: alpha('#25D366', 0.5),
                  '&:hover': { borderColor: '#25D366', bgcolor: alpha('#25D366', 0.05) },
                }}
              >
                Share on WhatsApp
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<EmailIcon />}
                onClick={() => handleSocialShare('email')}
                sx={{ justifyContent: 'flex-start' }}
              >
                Share via Email
              </Button>
              <Divider />
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CopyIcon />}
                onClick={handleCopyLink}
              >
                Copy Link
              </Button>
            </Stack>
          </DialogContent>
        </Dialog>

        {/* Report Dialog */}
        <Dialog
          open={reportDialogOpen}
          onClose={() => setReportDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={1} alignItems="center">
                <ReportIcon color="error" />
                <Typography variant="h6" fontWeight={600}>
                  Report Job
                </Typography>
              </Stack>
              <IconButton size="small" onClick={() => setReportDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Help us understand what's wrong with this job posting.
              </Typography>

              <FormControl component="fieldset">
                <FormLabel component="legend">Reason for reporting *</FormLabel>
                <RadioGroup
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                >
                  <FormControlLabel
                    value="spam"
                    control={<Radio />}
                    label="Spam or misleading"
                  />
                  <FormControlLabel
                    value="fraud"
                    control={<Radio />}
                    label="Fraudulent job posting"
                  />
                  <FormControlLabel
                    value="inappropriate"
                    control={<Radio />}
                    label="Inappropriate content"
                  />
                  <FormControlLabel
                    value="duplicate"
                    control={<Radio />}
                    label="Duplicate posting"
                  />
                  <FormControlLabel
                    value="expired"
                    control={<Radio />}
                    label="Job no longer available"
                  />
                  <FormControlLabel
                    value="other"
                    control={<Radio />}
                    label="Other"
                  />
                </RadioGroup>
              </FormControl>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Additional Details (Optional)"
                placeholder="Please provide more information about the issue..."
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
              />

              <Alert severity="info">
                Your report will be reviewed by our team within 24-48 hours.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setReportDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleSubmitReport}
              startIcon={<FlagIcon />}
            >
              Submit Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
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

export default JobActions;