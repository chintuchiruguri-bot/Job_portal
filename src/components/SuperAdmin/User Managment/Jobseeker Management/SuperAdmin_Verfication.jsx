/**
 * ============================================================
 * 🔍 VERIFICATION QUEUE - DARK THEME VERSION
 * ============================================================
 * Premium document verification queue with dark glassmorphism:
 * - Priority-based queue management
 * - Document preview and verification
 * - Bulk approve/reject actions
 * - Real-time status updates
 * - Advanced filtering and sorting
 * - Performance metrics
 * - Dark glassmorphism UI matching AllJobseekers theme
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Badge,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Tooltip,
  FormControl,
  Select,
  MenuItem,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Stack,
  Container,
  Snackbar,
  Divider,
  OutlinedInput,
  InputLabel,
  Collapse,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  VerifiedUser as VerifiedIcon,
  Warning as WarningIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  ZoomIn as ZoomInIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  Sort as SortIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Description as DocumentIcon,
  AdminPanelSettings as AdminIcon,
  Timer as TimerIcon,
  Assessment as AssessmentIcon,
  Shield as ShieldIcon,
  Security as SecurityIcon,
  Image as ImageIcon,
  PictureAsPdf as PdfIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Home as HomeIcon,
  PhotoCamera as PhotoIcon,
  CreditCard as CreditCardIcon,
  AccessTime as ClockIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  VerifiedUser as VerifiedBadgeIcon,
  Lock as LockIcon,
  CloudDone as CloudDoneIcon,
  LocationOn as LocationIcon,
  GetApp as ExportIcon,
  MoreVert as MoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const QueueCard = styled(Card)(({ theme, priority }) => {
  const getPriorityColor = () => {
    if (priority === 'high') return '#ef4444';
    if (priority === 'medium') return '#fbbf24';
    return '#4ade80';
  };

  return {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
    backdropFilter: 'blur(10px)',
    borderRadius: 16,
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginBottom: theme.spacing(2),
    transition: 'all 0.3s ease',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 6,
      background: getPriorityColor(),
      borderRadius: '16px 0 0 16px',
    },
    '&:hover': {
      transform: 'translateX(8px) translateY(-2px)',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(102, 126, 234, 0.3)',
    },
  };
});

const GridCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    approved: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
    verified: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
    rejected: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    in_review: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    high: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    medium: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    low: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
  };

  const colors = statusColors[status] || statusColors.pending;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#667eea',
  },
  '& .MuiSvgIcon-root': {
    color: '#fff',
  },
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  '& .MuiLinearProgress-bar': {
    borderRadius: 4,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

// ============================================================
// DOCUMENT TYPES
// ============================================================

const documentTypes = {
  identity_proof: {
    label: 'Aadhaar Card',
    icon: VerifiedBadgeIcon,
    color: '#667eea',
    priority: 1,
    estimatedTime: '2-4 hours',
  },
  pan_card: {
    label: 'PAN Card',
    icon: CreditCardIcon,
    color: '#764ba2',
    priority: 2,
    estimatedTime: '2-4 hours',
  },
  address_proof: {
    label: 'Address Proof',
    icon: HomeIcon,
    color: '#fbbf24',
    priority: 3,
    estimatedTime: '4-6 hours',
  },
  education_certificates: {
    label: 'Education',
    icon: SchoolIcon,
    color: '#4ade80',
    priority: 4,
    estimatedTime: '6-8 hours',
  },
  experience_certificates: {
    label: 'Experience',
    icon: WorkIcon,
    color: '#3b82f6',
    priority: 5,
    estimatedTime: '6-8 hours',
  },
  photo: {
    label: 'Profile Photo',
    icon: PhotoIcon,
    color: '#ec4899',
    priority: 6,
    estimatedTime: '1-2 hours',
  },
};

// ============================================================
// MOCK DATA - VERIFICATION QUEUE
// ============================================================

const mockVerificationQueue = [
  {
    id: 'vq1',
    jobseeker: {
      id: 1,
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 76543 21098',
      avatar: null,
      registrationDate: '2024-03-01',
      location: { city: 'Ahmedabad', state: 'Gujarat' },
    },
    document: {
      id: 'd11',
      type: 'identity_proof',
      status: 'pending',
      uploadedAt: '2024-03-01T10:00:00Z',
      fileName: 'aadhaar-amit.pdf',
      fileSize: 2.1,
      fileUrl: '/documents/aadhaar-amit.pdf',
      fileType: 'application/pdf',
    },
    priority: 'high',
    waitingTime: '3 days, 8 hours',
    waitingHours: 80,
    estimatedReviewTime: '2-4 hours',
    tags: ['First Submission', 'Urgent'],
  },
  {
    id: 'vq2',
    jobseeker: {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 87654 32109',
      avatar: null,
      registrationDate: '2024-02-10',
      location: { city: 'Mumbai', state: 'Maharashtra' },
    },
    document: {
      id: 'd8',
      type: 'address_proof',
      status: 'pending',
      uploadedAt: '2024-02-10T15:30:00Z',
      fileName: 'driving-license-priya.pdf',
      fileSize: 2.8,
      fileUrl: '/documents/driving-license-priya.pdf',
      fileType: 'application/pdf',
    },
    priority: 'high',
    waitingTime: '2 days, 16 hours',
    waitingHours: 64,
    estimatedReviewTime: '4-6 hours',
    tags: ['Resubmission', 'High Priority'],
  },
  {
    id: 'vq3',
    jobseeker: {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 87654 32109',
      avatar: null,
      registrationDate: '2024-02-10',
      location: { city: 'Mumbai', state: 'Maharashtra' },
    },
    document: {
      id: 'd9',
      type: 'education_certificates',
      status: 'in_review',
      uploadedAt: '2024-02-10T16:00:00Z',
      fileName: 'mca-certificate.pdf',
      fileSize: 5.2,
      fileUrl: '/documents/mca-certificate.pdf',
      fileType: 'application/pdf',
      reviewStartedAt: '2024-03-03T09:00:00Z',
      reviewedBy: 'Admin User',
    },
    priority: 'medium',
    waitingTime: '2 days, 12 hours',
    waitingHours: 60,
    estimatedReviewTime: '6-8 hours',
    tags: ['In Progress'],
  },
  {
    id: 'vq4',
    jobseeker: {
      id: 3,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@email.com',
      phone: '+91 65432 10987',
      avatar: null,
      registrationDate: '2024-02-28',
      location: { city: 'Hyderabad', state: 'Telangana' },
    },
    document: {
      id: 'd15',
      type: 'pan_card',
      status: 'pending',
      uploadedAt: '2024-03-02T11:00:00Z',
      fileName: 'pan-sneha.pdf',
      fileSize: 1.5,
      fileUrl: '/documents/pan-sneha.pdf',
      fileType: 'application/pdf',
    },
    priority: 'medium',
    waitingTime: '1 day, 20 hours',
    waitingHours: 44,
    estimatedReviewTime: '2-4 hours',
    tags: ['First Submission'],
  },
  {
    id: 'vq5',
    jobseeker: {
      id: 4,
      name: 'Rahul Desai',
      email: 'rahul.desai@email.com',
      phone: '+91 98760 54321',
      avatar: null,
      registrationDate: '2024-03-02',
      location: { city: 'Pune', state: 'Maharashtra' },
    },
    document: {
      id: 'd16',
      type: 'photo',
      status: 'pending',
      uploadedAt: '2024-03-03T08:30:00Z',
      fileName: 'profile-rahul.jpg',
      fileSize: 0.9,
      fileUrl: '/documents/profile-rahul.jpg',
      fileType: 'image/jpeg',
    },
    priority: 'low',
    waitingTime: '18 hours',
    waitingHours: 18,
    estimatedReviewTime: '1-2 hours',
    tags: ['Quick Review'],
  },
  {
    id: 'vq6',
    jobseeker: {
      id: 5,
      name: 'Ananya Gupta',
      email: 'ananya.gupta@email.com',
      phone: '+91 43210 98765',
      avatar: null,
      registrationDate: '2023-12-05',
      location: { city: 'Delhi', state: 'Delhi' },
    },
    document: {
      id: 'd17',
      type: 'education_certificates',
      status: 'pending',
      uploadedAt: '2024-03-03T10:15:00Z',
      fileName: 'btech-ananya.pdf',
      fileSize: 4.2,
      fileUrl: '/documents/btech-ananya.pdf',
      fileType: 'application/pdf',
    },
    priority: 'low',
    waitingTime: '12 hours',
    waitingHours: 12,
    estimatedReviewTime: '6-8 hours',
    tags: ['First Submission'],
  },
  {
    id: 'vq7',
    jobseeker: {
      id: 6,
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 99887 76655',
      avatar: null,
      registrationDate: '2024-02-25',
      location: { city: 'Jaipur', state: 'Rajasthan' },
    },
    document: {
      id: 'd18',
      type: 'identity_proof',
      status: 'pending',
      uploadedAt: '2024-03-02T14:20:00Z',
      fileName: 'aadhaar-vikram.pdf',
      fileSize: 2.3,
      fileUrl: '/documents/aadhaar-vikram.pdf',
      fileType: 'application/pdf',
    },
    priority: 'medium',
    waitingTime: '1 day, 10 hours',
    waitingHours: 34,
    estimatedReviewTime: '2-4 hours',
    tags: ['Resubmission'],
  },
  {
    id: 'vq8',
    jobseeker: {
      id: 7,
      name: 'Kavita Nair',
      email: 'kavita.nair@email.com',
      phone: '+91 88776 65544',
      avatar: null,
      registrationDate: '2024-03-01',
      location: { city: 'Kochi', state: 'Kerala' },
    },
    document: {
      id: 'd19',
      type: 'experience_certificates',
      status: 'pending',
      uploadedAt: '2024-03-03T09:45:00Z',
      fileName: 'experience-kavita.pdf',
      fileSize: 3.8,
      fileUrl: '/documents/experience-kavita.pdf',
      fileType: 'application/pdf',
    },
    priority: 'low',
    waitingTime: '14 hours',
    waitingHours: 14,
    estimatedReviewTime: '6-8 hours',
    tags: ['Optional Document'],
  },
];

// Calculate statistics
const calculateQueueStats = (queue) => {
  const total = queue.length;
  const pending = queue.filter(q => q.document.status === 'pending').length;
  const inReview = queue.filter(q => q.document.status === 'in_review').length;
  const highPriority = queue.filter(q => q.priority === 'high').length;
  
  const avgWaitingHours = total > 0
    ? Math.round(queue.reduce((sum, q) => sum + q.waitingHours, 0) / total)
    : 0;

  return { total, pending, inReview, highPriority, avgWaitingHours };
};

// ============================================================
// VERIFICATION DIALOG
// ============================================================

const VerificationDialog = ({ open, onClose, queueItem, onVerify }) => {
  const [action, setAction] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!queueItem) return null;

  const { jobseeker, document } = queueItem;
  const docType = documentTypes[document.type];
  const Icon = docType.icon;

  const handleVerify = () => {
    onVerify(queueItem.id, action, rejectionReason, adminNotes);
    setAction(null);
    setRejectionReason('');
    setAdminNotes('');
    onClose();
  };

  const isPDF = document.fileType === 'application/pdf';
  const isImage = document.fileType?.startsWith('image/');

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{
                bgcolor: `${docType.color}30`,
                width: 56,
                height: 56,
              }}>
                <Icon sx={{ color: docType.color, fontSize: 28 }} />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                  Document Verification
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  {docType.label}
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          {/* Jobseeker Info */}
          <InfoCard sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#667eea' }}>
              Jobseeker Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Avatar sx={{ bgcolor: '#667eea', width: 40, height: 40 }}>
                    {jobseeker.name.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#fff' }}>
                      {jobseeker.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      ID: {jobseeker.id}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <EmailIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.email}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PhoneIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.phone}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 1.5 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {jobseeker.location.city}, {jobseeker.location.state}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Registered On
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(jobseeker.registrationDate).toLocaleDateString()}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </InfoCard>

          {/* Document Details */}
          <InfoCard sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fbbf24' }}>
              Document Details
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    File Name
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500, wordBreak: 'break-word', color: '#fff' }}>
                    {document.fileName}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    File Size
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#fff' }}>
                    {document.fileSize} MB
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Uploaded At
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#fff' }}>
                    {new Date(document.uploadedAt).toLocaleString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Waiting Time
                  </Typography>
                  <StatusBadge
                    label={queueItem.waitingTime}
                    size="small"
                    status={queueItem.priority}
                  />
                </Box>
              </Grid>
            </Grid>
          </InfoCard>

          {/* Tags */}
          {queueItem.tags && queueItem.tags.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 1 }}>
                Tags
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {queueItem.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      fontWeight: 600,
                      border: '1px solid rgba(102, 126, 234, 0.3)',
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}

          {/* Preview Button */}
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Button
              variant="outlined"
              startIcon={<ZoomInIcon />}
              onClick={() => setPreviewOpen(true)}
              sx={{
                borderRadius: 2,
                borderColor: 'rgba(255,255,255,0.2)',
                color: '#fff',
                fontWeight: 600,
                px: 4,
                borderWidth: 1,
                '&:hover': {
                  borderColor: '#667eea',
                  bgcolor: 'rgba(102, 126, 234, 0.1)',
                  borderWidth: 1,
                },
              }}
            >
              Preview Document
            </Button>
          </Box>

          {/* Verification Actions */}
          {action && (
            <Box>
              {action === 'reject' && (
                <SearchField
                  fullWidth
                  multiline
                  rows={3}
                  label="Rejection Reason *"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  required
                  placeholder="Please provide a clear reason for rejection..."
                  sx={{ mb: 2 }}
                />
              )}
              <SearchField
                fullWidth
                multiline
                rows={2}
                label="Admin Notes (Optional)"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Any additional notes..."
              />
            </Box>
          )}

          {/* Status if in review */}
          {document.status === 'in_review' && (
            <Alert 
              severity="info" 
              sx={{ 
                mt: 2, 
                borderRadius: 2,
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#fff',
                '& .MuiAlert-icon': { color: '#3b82f6' },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Currently being reviewed by: {document.reviewedBy}
              </Typography>
            </Alert>
          )}
        </DialogContent>

        <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
          <Button 
            onClick={onClose} 
            sx={{ 
              color: 'rgba(255,255,255,0.7)',
              borderRadius: 2,
            }}
          >
            Cancel
          </Button>
          {action ? (
            <Button
              variant="contained"
              onClick={handleVerify}
              disabled={action === 'reject' && !rejectionReason}
              sx={{
                background: action === 'approve'
                  ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)'
                  : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                '&:hover': {
                  background: action === 'approve'
                    ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                    : 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                },
              }}
            >
              Confirm {action === 'approve' ? 'Approval' : 'Rejection'}
            </Button>
          ) : (
            <>
              <Button
                variant="contained"
                startIcon={<RejectIcon />}
                onClick={() => setAction('reject')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                  },
                }}
              >
                Reject
              </Button>
              <Button
                variant="contained"
                startIcon={<ApproveIcon />}
                onClick={() => setAction('approve')}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
                  },
                }}
              >
                Approve
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ 
              bgcolor: 'rgba(102, 126, 234, 0.2)', 
              width: 48,
              height: 48,
            }}>
              {isPDF ? <PdfIcon sx={{ color: '#667eea' }} /> : <ImageIcon sx={{ color: '#667eea' }} />}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Document Preview
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {document.fileName}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={() => setPreviewOpen(false)} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3, minHeight: 400 }}>
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 400,
            p: 3,
          }}>
            {isPDF ? (
              <>
                <PdfIcon sx={{ fontSize: 120, color: '#667eea', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#fff' }}>
                  PDF Document
                </Typography>
              </>
            ) : (
              <>
                <ImageIcon sx={{ fontSize: 120, color: '#667eea', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#fff' }}>
                  Image Document
                </Typography>
              </>
            )}
            <Typography variant="body2" sx={{ mb: 2, color: 'rgba(255,255,255,0.7)' }}>
              {document.fileSize} MB
            </Typography>
            <Alert 
              severity="info" 
              sx={{ 
                borderRadius: 2,
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#fff',
                '& .MuiAlert-icon': { color: '#3b82f6' },
              }}
            >
              Document preview would be displayed here in production with actual file URLs
            </Alert>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button 
            onClick={() => setPreviewOpen(false)} 
            sx={{ color: 'rgba(255,255,255,0.7)', borderRadius: 2 }}
          >
            Close
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
              },
            }}
          >
            Download
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const VerificationQueue = () => {
  // State Management
  const [queue, setQueue] = useState(mockVerificationQueue);
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortBy, setSortBy] = useState('priority');
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedQueueItem, setSelectedQueueItem] = useState(null);
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const stats = calculateQueueStats(queue);

  // Filtering and Sorting
  const filteredQueue = useMemo(() => {
    return queue.filter(item => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        item.jobseeker.name.toLowerCase().includes(searchLower) ||
        item.jobseeker.email.toLowerCase().includes(searchLower) ||
        item.document.fileName.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filterType !== 'all' && item.document.type !== filterType) {
        return false;
      }

      if (filterPriority !== 'all' && item.priority !== filterPriority) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      } else if (sortBy === 'date') {
        return new Date(b.document.uploadedAt) - new Date(a.document.uploadedAt);
      } else if (sortBy === 'waiting') {
        return b.waitingHours - a.waitingHours;
      } else if (sortBy === 'type') {
        return documentTypes[a.document.type].priority - documentTypes[b.document.type].priority;
      }
      return 0;
    });
  }, [queue, searchQuery, filterType, filterPriority, sortBy]);

  const paginatedQueue = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredQueue.slice(start, start + rowsPerPage);
  }, [filteredQueue, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedItems(paginatedQueue.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleVerify = (queueItemId, action, rejectionReason, adminNotes) => {
    setQueue(prev => prev.filter(item => item.id !== queueItemId));
    
    const message = action === 'approve'
      ? '✅ Document approved successfully!'
      : '❌ Document rejected. Jobseeker will be notified.';
    
    setSnackbar({ open: true, message, severity: action === 'approve' ? 'success' : 'warning' });
    setSelectedItems(prev => prev.filter(id => id !== queueItemId));
  };

  const handleBulkApprove = () => {
    setQueue(prev => prev.filter(item => !selectedItems.includes(item.id)));
    setSnackbar({ 
      open: true, 
      message: `✅ ${selectedItems.length} documents approved successfully!`, 
      severity: 'success' 
    });
    setSelectedItems([]);
  };

  const handleOpenVerification = (item) => {
    setSelectedQueueItem(item);
    setVerificationDialogOpen(true);
  };

  const handleQuickApprove = (item) => {
    handleVerify(item.id, 'approve', '', '');
  };

  // Render Statistics Cards
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Queue
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#fff' }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <DocumentIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Pending Review
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#fbbf24' }}>
                  {stats.pending}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <ClockIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  High Priority
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#ef4444' }}>
                  {stats.highPriority}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Wait Time
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#3b82f6' }}>
                  {stats.avgWaitingHours}h
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <TimerIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // Render Filter Panel
  const renderFilterPanel = () => (
    <FilterPanel>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterIcon /> Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          <ExpandMoreIcon sx={{ transform: filterOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Document Type</InputLabel>
              <StyledSelect
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                label="Document Type"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Types</MenuItem>
                {Object.entries(documentTypes).map(([key, type]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>{type.label}</MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Priority Level</InputLabel>
              <StyledSelect
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                label="Priority Level"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Priorities</MenuItem>
                <MenuItem value="high" sx={{ color: '#fff' }}>High Priority</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium Priority</MenuItem>
                <MenuItem value="low" sx={{ color: '#fff' }}>Low Priority</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Sort By</InputLabel>
              <StyledSelect
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort By"
              >
                <MenuItem value="priority" sx={{ color: '#fff' }}>Sort by Priority</MenuItem>
                <MenuItem value="date" sx={{ color: '#fff' }}>Sort by Date</MenuItem>
                <MenuItem value="waiting" sx={{ color: '#fff' }}>Sort by Wait Time</MenuItem>
                <MenuItem value="type" sx={{ color: '#fff' }}>Sort by Type</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  setFilterType('all');
                  setFilterPriority('all');
                  setSortBy('priority');
                }}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                Apply Filters
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Collapse>
    </FilterPanel>
  );

  // Render Toolbar
  const renderToolbar = () => (
    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <SearchField
          placeholder="Search jobseeker, email, document..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        {selectedItems.length > 0 && (
          <Chip
            label={`${selectedItems.length} selected`}
            onDelete={() => setSelectedItems([])}
            sx={{
              background: 'rgba(102, 126, 234, 0.2)',
              color: '#667eea',
              border: '1px solid #667eea',
            }}
          />
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(e, newView) => newView && setViewMode(newView)}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.2)',
              '&.Mui-selected': {
                background: 'rgba(102, 126, 234, 0.2)',
                color: '#667eea',
                border: '1px solid #667eea',
              },
            },
          }}
        >
          <ToggleButton value="list"><ListViewIcon /></ToggleButton>
          <ToggleButton value="grid"><GridViewIcon /></ToggleButton>
        </ToggleButtonGroup>

        <Tooltip title="Refresh">
          <ActionButton onClick={() => window.location.reload()}>
            <RefreshIcon />
          </ActionButton>
        </Tooltip>

        {selectedItems.length > 0 && (
          <Button
            variant="contained"
            startIcon={<ApproveIcon />}
            onClick={handleBulkApprove}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
            }}
          >
            Approve ({selectedItems.length})
          </Button>
        )}

        <Button
          variant="contained"
          startIcon={<FilterIcon />}
          onClick={() => setFilterOpen(!filterOpen)}
          sx={{
            background: filterOpen ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.1)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Filters
        </Button>
      </Box>
    </Box>
  );

  // Render List View
  const renderListView = () => (
    <DataCard>
      <CardContent sx={{ p: 2 }}>
        {paginatedQueue.length > 0 ? (
          <>
            {paginatedQueue.map((item) => {
              const docType = documentTypes[item.document.type];
              const Icon = docType.icon;

              return (
                <QueueCard key={item.id} priority={item.priority}>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs="auto">
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onChange={() => handleSelectOne(item.id)}
                          sx={{
                            color: 'rgba(255,255,255,0.7)',
                            '&.Mui-checked': { color: '#667eea' },
                          }}
                        />
                      </Grid>

                      <Grid item xs="auto">
                        <Avatar sx={{
                          bgcolor: `${docType.color}30`,
                          width: 56,
                          height: 56,
                          border: `2px solid ${docType.color}`,
                        }}>
                          <Icon sx={{ color: docType.color, fontSize: 28 }} />
                        </Avatar>
                      </Grid>

                      <Grid item xs>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                            {item.jobseeker.name}
                          </Typography>
                          <StatusBadge
                            label={item.priority.toUpperCase()}
                            size="small"
                            status={item.priority}
                          />
                        </Box>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 0.5 }}>
                          {item.jobseeker.email} • {item.jobseeker.phone}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                          <Chip
                            icon={<Icon />}
                            label={docType.label}
                            size="small"
                            sx={{ 
                              bgcolor: `${docType.color}30`, 
                              color: docType.color, 
                              fontWeight: 600,
                              border: `1px solid ${docType.color}`,
                            }}
                          />
                          <Chip
                            icon={<ClockIcon />}
                            label={`Wait: ${item.waitingTime}`}
                            size="small"
                            sx={{ 
                              bgcolor: 'rgba(255,255,255,0.05)',
                              color: 'rgba(255,255,255,0.8)',
                              border: '1px solid rgba(255,255,255,0.1)',
                            }}
                          />
                          <Chip
                            icon={<DocumentIcon />}
                            label={item.document.fileName.length > 20 ? item.document.fileName.substring(0, 20) + '...' : item.document.fileName}
                            size="small"
                            sx={{ 
                              bgcolor: 'rgba(255,255,255,0.05)',
                              color: 'rgba(255,255,255,0.8)',
                              border: '1px solid rgba(255,255,255,0.1)',
                            }}
                          />
                        </Box>
                      </Grid>

                      <Grid item xs="auto">
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Tooltip title="View & Verify">
                            <ActionButton onClick={() => handleOpenVerification(item)}>
                              <ViewIcon />
                            </ActionButton>
                          </Tooltip>
                          <Tooltip title="Quick Approve">
                            <IconButton
                              onClick={() => handleQuickApprove(item)}
                              sx={{
                                color: 'rgba(255,255,255,0.7)',
                                '&:hover': { 
                                  color: '#4ade80',
                                  background: 'rgba(74, 222, 128, 0.1)',
                                },
                              }}
                            >
                              <ApproveIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </QueueCard>
              );
            })}
          </>
        ) : (
          <Box sx={{ textAlign: 'center', py: 12 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 100, color: '#4ade80', mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, color: '#fff' }}>
              🎉 All Caught Up!
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3 }}>
              No documents pending verification at the moment.
            </Typography>
            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={() => window.location.reload()}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
              }}
            >
              Refresh Queue
            </Button>
          </Box>
        )}

        {filteredQueue.length > 0 && (
          <TablePagination
            component="div"
            count={filteredQueue.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ 
              borderTop: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              '& .MuiTablePagination-select': {
                borderRadius: 2,
              },
            }}
          />
        )}
      </CardContent>
    </DataCard>
  );

  // Render Grid View
  const renderGridView = () => (
    <>
      <Grid container spacing={3}>
        {paginatedQueue.map((item) => {
          const docType = documentTypes[item.document.type];
          const Icon = docType.icon;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
              <GridCard>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Checkbox
                    checked={selectedItems.includes(item.id)}
                    onChange={() => handleSelectOne(item.id)}
                    sx={{ 
                      color: 'rgba(255,255,255,0.7)', 
                      p: 0,
                      '&.Mui-checked': { color: '#667eea' },
                    }}
                  />
                  <StatusBadge
                    size="small"
                    label={item.priority}
                    status={item.priority}
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ 
                    width: 80, 
                    height: 80, 
                    bgcolor: `${docType.color}30`, 
                    mb: 1.5,
                    border: `3px solid ${docType.color}`,
                  }}>
                    <Icon sx={{ fontSize: 40, color: docType.color }} />
                  </Avatar>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                    {item.jobseeker.name}
                  </Typography>
                  <Chip
                    label={docType.label}
                    size="small"
                    sx={{
                      bgcolor: `${docType.color}30`,
                      color: docType.color,
                      fontWeight: 600,
                      border: `1px solid ${docType.color}`,
                    }}
                  />
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <EmailIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }} noWrap>
                      {item.jobseeker.email}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <PhoneIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      {item.jobseeker.phone}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <LocationIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      {item.jobseeker.location.city}, {item.jobseeker.location.state}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ClockIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      Waiting: {item.waitingTime}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', mb: 0.5, display: 'block' }}>
                    Document
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }} noWrap>
                    {item.document.fileName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {item.document.fileSize} MB
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                  <Button
                    size="small"
                    startIcon={<ViewIcon />}
                    onClick={() => handleOpenVerification(item)}
                    sx={{
                      flex: 1,
                      color: '#fff',
                      borderColor: 'rgba(255,255,255,0.2)',
                      '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                    }}
                    variant="outlined"
                  >
                    View
                  </Button>
                  <Button
                    size="small"
                    startIcon={<ApproveIcon />}
                    onClick={() => handleQuickApprove(item)}
                    sx={{
                      flex: 1,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                    }}
                    variant="contained"
                  >
                    Approve
                  </Button>
                </Box>
              </GridCard>
            </Grid>
          );
        })}
      </Grid>

      {filteredQueue.length > 0 && (
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
          <TablePagination
            component="div"
            count={filteredQueue.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ color: '#fff' }}
          />
        </Box>
      )}
    </>
  );

  // Main Render
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          Verification Queue
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Review and verify jobseeker documents efficiently
        </Typography>
      </Box>

      {/* Progress Section */}
      {stats.total > 0 && (
        <DataCard sx={{ mb: 3, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff' }}>
              Queue Progress
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#667eea' }}>
              {stats.pending} / {stats.total} Pending
            </Typography>
          </Box>
          <StyledLinearProgress 
            variant="determinate" 
            value={((stats.total - stats.pending) / stats.total) * 100} 
          />
        </DataCard>
      )}

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Filter Panel */}
      {renderFilterPanel()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'list' && renderListView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Verification Dialog */}
      <VerificationDialog
        open={verificationDialogOpen}
        onClose={() => {
          setVerificationDialogOpen(false);
          setSelectedQueueItem(null);
        }}
        queueItem={selectedQueueItem}
        onVerify={handleVerify}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            borderRadius: 3,
            background: snackbar.severity === 'success'
              ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)'
              : snackbar.severity === 'error'
              ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
              : snackbar.severity === 'warning'
              ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)'
              : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            color: '#fff',
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '& .MuiAlert-icon': { color: '#fff' },
            '& .MuiAlert-action': { color: '#fff' },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default VerificationQueue;