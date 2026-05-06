// ================================================================
// JOB CARD COMPONENT
// Displays individual job listings with detailed information
// Features: Match scoring, Quick apply, Save, Share, Status badges
// ================================================================

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Avatar,
  Stack,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  LinearProgress,
  Badge,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  Work as WorkIcon,
  AttachMoney as MoneyIcon,
  Schedule as TimeIcon,
  BusinessCenter as BusinessIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  Visibility as ViewIcon,
  Send as ApplyIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  TrendingUp as TrendingUpIcon,
  LocalFireDepartment as FireIcon,
  VerifiedUser as VerifiedIcon,
  AccessTime as ClockIcon,
  People as PeopleIcon,
  CheckCircle as CheckIcon,
  Report as ReportIcon,
  Link as LinkIcon,
  Close as CloseIcon,
  Email as EmailIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  WhatsApp as WhatsAppIcon,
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
      light: '#9c6fc4',
      dark: '#5a3880',
    },
    success: {
      main: '#10b981',
      light: '#34d399',
      dark: '#059669',
    },
    warning: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
    },
    error: {
      main: '#ef4444',
      light: '#f87171',
      dark: '#dc2626',
    },
    info: {
      main: '#3b82f6',
      light: '#60a5fa',
      dark: '#2563eb',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Animations
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

// Styled Components
const StyledCard = styled(Card)(({ theme, featured }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  border: featured ? `2px solid ${theme.palette.primary.main}` : `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'visible',
  animation: `${slideIn} 0.4s ease-out`,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 40px rgba(102, 126, 234, 0.25)',
    '& .hover-actions': {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
}));

const MatchScoreBadge = styled(Paper)(({ theme, score }) => ({
  position: 'absolute',
  top: -12,
  right: 16,
  padding: '8px 16px',
  borderRadius: 20,
  background: score >= 90
    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    : score >= 70
    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    : score >= 50
    ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
    : 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
  color: 'white',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  display: 'flex',
  alignItems: 'center',
  gap: 1,
  zIndex: 1,
}));

const FeaturedBanner = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  color: 'white',
  padding: '4px 12px',
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '0.75rem',
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const CompanyLogo = styled(Avatar)(({ theme }) => ({
  width: 72,
  height: 72,
  border: `3px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  background: 'white',
  '& .MuiAvatar-img': {
    objectFit: 'contain',
    padding: 8,
  },
}));

const JobCard = ({
  job = {},
  onApply,
  onSave,
  onShare,
  onView,
  showMatchScore = true,
  compact = false,
}) => {
  // Default job data structure
  const defaultJob = {
    id: 1,
    position: 'Senior Software Engineer',
    company: 'Tech Corp',
    companyLogo: null,
    location: 'San Francisco, CA',
    locationType: 'Remote',
    salary: '$120k - $180k',
    postedTime: '2 days ago',
    jobType: 'Full-time',
    experience: '5-8 years',
    applicants: 127,
    matchScore: 92,
    featured: false,
    urgent: false,
    verified: true,
    skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    benefits: ['Health Insurance', '401k', 'Remote Work', 'Flexible Hours'],
    description: 'We are looking for a talented Senior Software Engineer to join our growing team...',
    saved: false,
    applied: false,
    ...job,
  };

  const jobData = defaultJob;

  // State
  const [saved, setSaved] = useState(jobData.saved);
  const [applied, setApplied] = useState(jobData.applied);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  // Event Handlers
  const handleSaveToggle = () => {
    setSaved(!saved);
    if (onSave) onSave(jobData.id, !saved);
  };

  const handleApplyClick = () => {
    setApplyDialogOpen(true);
    handleMenuClose();
  };

  const handleConfirmApply = () => {
    setApplied(true);
    setApplyDialogOpen(false);
    if (onApply) onApply(jobData.id, coverLetter);
  };

  const handleShareClick = () => {
    setShareDialogOpen(true);
    handleMenuClose();
  };

  const handleViewDetails = () => {
    if (onView) onView(jobData.id);
    handleMenuClose();
  };

  const handleMenuOpen = (event) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://jobs.example.com/job/${jobData.id}`);
    handleMenuClose();
  };

  const handleSocialShare = (platform) => {
    const url = `https://jobs.example.com/job/${jobData.id}`;
    const text = `Check out this ${jobData.position} position at ${jobData.company}!`;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      email: `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank');
    }
    setShareDialogOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <StyledCard featured={jobData.featured}>
        {/* Featured Banner */}
        {jobData.featured && (
          <FeaturedBanner>
            <FireIcon sx={{ fontSize: 16 }} />
            FEATURED JOB
          </FeaturedBanner>
        )}

        {/* Match Score Badge */}
        {showMatchScore && jobData.matchScore && (
          <MatchScoreBadge score={jobData.matchScore} elevation={3}>
            <TrendingUpIcon sx={{ fontSize: 18 }} />
            <Typography variant="body2" fontWeight={700}>
              {jobData.matchScore}% Match
            </Typography>
          </MatchScoreBadge>
        )}

        <CardContent sx={{ flexGrow: 1, p: 3, pt: jobData.featured ? 2 : 4 }}>
          {/* Header Section */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
              <CompanyLogo src={jobData.companyLogo} alt={jobData.company}>
                <BusinessIcon sx={{ fontSize: 32, color: 'primary.main' }} />
              </CompanyLogo>

              <Box sx={{ flex: 1 }}>
                {/* Job Title */}
                <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" sx={{ mb: 0.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {jobData.position}
                  </Typography>
                  {jobData.verified && (
                    <Tooltip title="Verified Employer">
                      <VerifiedIcon sx={{ fontSize: 18, color: 'info.main' }} />
                    </Tooltip>
                  )}
                  {jobData.urgent && (
                    <Chip
                      icon={<ClockIcon sx={{ fontSize: 14 }} />}
                      label="Urgent"
                      size="small"
                      color="error"
                      sx={{ height: 20, fontWeight: 600 }}
                    />
                  )}
                </Stack>

                {/* Company Name */}
                <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 600, mb: 1.5 }}>
                  {jobData.company}
                </Typography>

                {/* Job Details Row 1 */}
                <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      {jobData.location}
                    </Typography>
                  </Box>
                  <Chip
                    label={jobData.locationType}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ height: 20, fontWeight: 600 }}
                  />
                </Stack>

                {/* Job Details Row 2 */}
                <Stack direction="row" spacing={2} flexWrap="wrap">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <MoneyIcon sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="caption" fontWeight={600} sx={{ color: 'success.main' }}>
                      {jobData.salary}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      {jobData.postedTime}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <WorkIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      {jobData.jobType}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>

            {/* Action Buttons */}
            <Stack direction="column" spacing={0.5} sx={{ ml: 1 }}>
              <Tooltip title={saved ? 'Saved' : 'Save Job'}>
                <IconButton
                  size="small"
                  onClick={handleSaveToggle}
                  sx={{
                    color: saved ? 'warning.main' : 'text.secondary',
                    '&:hover': { bgcolor: alpha(theme.palette.warning.main, 0.1) },
                  }}
                >
                  {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                </IconButton>
              </Tooltip>
              <Tooltip title="More Options">
                <IconButton size="small" onClick={handleMenuOpen}>
                  <MoreVertIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>

          {/* Description */}
          {!compact && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mb: 2,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.6,
              }}
            >
              {jobData.description}
            </Typography>
          )}

          {/* Skills */}
          <Box sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {jobData.skills.slice(0, compact ? 3 : 5).map((skill, index) => (
                <Chip
                  key={index}
                  label={skill}
                  size="small"
                  sx={{
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    color: 'primary.dark',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                  }}
                />
              ))}
              {jobData.skills.length > (compact ? 3 : 5) && (
                <Chip
                  label={`+${jobData.skills.length - (compact ? 3 : 5)}`}
                  size="small"
                  sx={{
                    bgcolor: alpha(theme.palette.text.secondary, 0.08),
                    color: 'text.secondary',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                  }}
                />
              )}
            </Stack>
          </Box>

          {/* Benefits */}
          {!compact && jobData.benefits && jobData.benefits.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                Benefits:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {jobData.benefits.slice(0, 3).map((benefit, index) => (
                  <Chip
                    key={index}
                    icon={<CheckIcon sx={{ fontSize: 14 }} />}
                    label={benefit}
                    size="small"
                    variant="outlined"
                    sx={{
                      height: 24,
                      fontSize: '0.7rem',
                      borderColor: alpha(theme.palette.success.main, 0.3),
                      color: 'success.dark',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Applicants Counter */}
          {jobData.applicants && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PeopleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {jobData.applicants} applicants
              </Typography>
              {jobData.applicants > 100 && (
                <Chip
                  label="High Interest"
                  size="small"
                  color="warning"
                  sx={{ height: 18, fontSize: '0.65rem', fontWeight: 600 }}
                />
              )}
            </Box>
          )}
        </CardContent>

        <Divider />

        {/* Card Actions */}
        <CardActions sx={{ p: 2, justifyContent: 'space-between' }}>
          <Button
            variant="outlined"
            startIcon={<ViewIcon />}
            onClick={handleViewDetails}
            sx={{ flex: 1, mr: 1, fontWeight: 600 }}
          >
            View Details
          </Button>
          <Button
            variant="contained"
            startIcon={applied ? <CheckIcon /> : <ApplyIcon />}
            onClick={handleApplyClick}
            disabled={applied}
            sx={{
              flex: 1,
              fontWeight: 600,
              background: applied
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: applied
                  ? 'linear-gradient(135deg, #059669 0%, #047857 100%)'
                  : 'linear-gradient(135deg, #5568d3 0%, #5a3880 100%)',
              },
            }}
          >
            {applied ? 'Applied' : 'Quick Apply'}
          </Button>
        </CardActions>

        {/* More Options Menu */}
        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={handleMenuClose}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={handleViewDetails}>
            <ListItemIcon>
              <ViewIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View Full Details</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleSaveToggle}>
            <ListItemIcon>
              {saved ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
            </ListItemIcon>
            <ListItemText>{saved ? 'Remove from Saved' : 'Save for Later'}</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleShareClick}>
            <ListItemIcon>
              <ShareIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share Job</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleCopyLink}>
            <ListItemIcon>
              <LinkIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Copy Link</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem>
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
                Apply for {jobData.position}
              </Typography>
              <IconButton size="small" onClick={() => setApplyDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2}>
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Company: <strong>{jobData.company}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Location: <strong>{jobData.location}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Salary: <strong>{jobData.salary}</strong>
                </Typography>
              </Box>
              <Divider />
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
                <Typography variant="caption" color="text.secondary">
                  Your resume and profile will be shared with the employer.
                </Typography>
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setApplyDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleConfirmApply} startIcon={<ApplyIcon />}>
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
                sx={{ justifyContent: 'flex-start' }}
              >
                Share on LinkedIn
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<TwitterIcon />}
                onClick={() => handleSocialShare('twitter')}
                sx={{ justifyContent: 'flex-start' }}
              >
                Share on Twitter
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FacebookIcon />}
                onClick={() => handleSocialShare('facebook')}
                sx={{ justifyContent: 'flex-start' }}
              >
                Share on Facebook
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<WhatsAppIcon />}
                onClick={() => handleSocialShare('whatsapp')}
                sx={{ justifyContent: 'flex-start' }}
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
                startIcon={<LinkIcon />}
                onClick={handleCopyLink}
              >
                Copy Link
              </Button>
            </Stack>
          </DialogContent>
        </Dialog>
      </StyledCard>
    </ThemeProvider>
  );
};

export default JobCard;