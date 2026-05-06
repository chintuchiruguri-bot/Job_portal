import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  Button,
  LinearProgress,
  Chip,
  Grid,
  CircularProgress,
  Alert,
  Paper,
  Snackbar,
  alpha,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  Badge,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Stack,
  Divider,
  Tabs,
  Tab,
} from "@mui/material";
import { styled, keyframes } from '@mui/material/styles';
import {
  CloudUpload as Upload,
  CheckCircle as Check,
  AccessTime as Clock,
  Cancel as X,
  Refresh as RefreshCw,
  Visibility as Eye,
  VerifiedUser as VerifiedIcon,
  Description as DocumentIcon,
  CloudDone as CloudDoneIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Delete as DeleteIcon,
  ZoomIn as ZoomInIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Shield as ShieldIcon,
  Lock as LockIcon,
  Verified as VerifiedBadgeIcon,
  PictureAsPdf as PdfIcon,
  Image as ImageIcon,
  AdminPanelSettings as AdminIcon,
  Timeline as TimelineIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Help as HelpIcon,
  Assessment as AssessmentIcon,
  FileCopy as FileText,
} from "@mui/icons-material";

// Advanced Animations
const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

const slideInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

// Styled Components
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 15s ease infinite`,
  padding: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
    opacity: 0.3,
    animation: `${float} 20s ease-in-out infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 24,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  animation: `${slideInUp} 0.6s ease-out`,
  '&:hover': {
    transform: 'translateY(-12px) scale(1.01)',
    boxShadow: '0 24px 64px rgba(102, 126, 234, 0.25)',
    border: '1px solid rgba(102, 126, 234, 0.4)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
    transition: 'left 0.6s',
  },
  '&:hover::before': {
    left: '100%',
  },
}));

const HeroCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  marginBottom: theme.spacing(4),
  borderRadius: 32,
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 16px 48px rgba(0, 0, 0, 0.12)',
  border: '2px solid rgba(255, 255, 255, 0.5)',
  position: 'relative',
  overflow: 'hidden',
  animation: `${scaleIn} 0.8s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '6px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    backgroundSize: '200% 100%',
    animation: `${shimmer} 3s linear infinite`,
  },
}));

const DocumentCard = styled(GlassCard)(({ status }) => {
  const getStatusGradient = () => {
    switch (status) {
      case 'approved':
        return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      case 'rejected':
        return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
      case 'pending':
        return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
      case 'in_review':
        return 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
      default:
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
  };

  return {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '5px',
      background: getStatusGradient(),
      borderRadius: '24px 24px 0 0',
    },
  };
});

const UploadZone = styled(Box)(({ isDragging }) => ({
  padding: '32px',
  textAlign: 'center',
  border: '3px dashed',
  borderColor: isDragging ? '#667eea' : 'rgba(102, 126, 234, 0.3)',
  borderRadius: 20,
  background: isDragging 
    ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)'
    : 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
  transition: 'all 0.3s ease-in-out',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    borderColor: '#667eea',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.12) 0%, rgba(118, 75, 162, 0.12) 100%)',
    transform: 'scale(1.02)',
  },
  ...(isDragging && {
    transform: 'scale(1.05)',
    boxShadow: '0 12px 40px rgba(102, 126, 234, 0.3)',
  }),
}));

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 20,
  borderRadius: 10,
  backgroundColor: alpha(theme?.palette?.grey?.[300] || '#e0e0e0', 0.2),
  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
  position: 'relative',
  overflow: 'visible',
  '& .MuiLinearProgress-bar': {
    borderRadius: 10,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    backgroundSize: '200% 100%',
    animation: `${shimmer} 2s linear infinite`,
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.5)',
  },
}));

const StatusChip = styled(Chip)(({ statuscolor = 'default' }) => {
  const getColors = () => {
    const colors = {
      success: {
        bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        shadow: 'rgba(16, 185, 129, 0.4)',
      },
      error: {
        bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        shadow: 'rgba(239, 68, 68, 0.4)',
      },
      warning: {
        bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        shadow: 'rgba(245, 158, 11, 0.4)',
      },
      info: {
        bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        shadow: 'rgba(59, 130, 246, 0.4)',
      },
      default: {
        bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        shadow: 'rgba(102, 126, 234, 0.4)',
      },
    };
    return colors[statuscolor] || colors.default;
  };

  const colors = getColors();

  return {
    borderRadius: 12,
    fontWeight: 700,
    fontSize: '0.85rem',
    padding: '8px 16px',
    height: 'auto',
    background: colors.bg,
    color: '#ffffff',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    boxShadow: `0 4px 16px ${colors.shadow}`,
    transition: 'all 0.3s ease-in-out',
    animation: `${pulse} 2s ease-in-out infinite`,
    '&:hover': {
      transform: 'scale(1.08) translateY(-2px)',
      boxShadow: `0 8px 24px ${colors.shadow}`,
    },
    '& .MuiChip-icon': {
      fontSize: '1.3rem',
      color: '#ffffff',
    },
  };
});

const AnimatedAvatar = styled(Avatar)(({ theme }) => ({
  width: 72,
  height: 72,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  border: '4px solid rgba(255, 255, 255, 0.5)',
  animation: `${float} 3s ease-in-out infinite`,
}));

const PremiumButton = styled(Button)(({ theme }) => ({
  borderRadius: 16,
  textTransform: 'none',
  fontWeight: 700,
  fontSize: '1rem',
  padding: '14px 32px',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  backgroundSize: '200% 100%',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 0,
    height: 0,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.3)',
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.6s, height 0.6s',
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 16px 40px rgba(102, 126, 234, 0.5)',
    backgroundPosition: '100% 0',
    '&::before': {
      width: '400px',
      height: '400px',
    },
  },
  '&:active': {
    transform: 'translateY(0px)',
  },
  '&:disabled': {
    background: 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)',
    color: '#ffffff',
    opacity: 0.7,
  },
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 20,
  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
  border: '2px solid rgba(102, 126, 234, 0.2)',
  backdropFilter: 'blur(10px)',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateX(8px)',
    borderColor: 'rgba(102, 126, 234, 0.4)',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.15)',
  },
}));

// Document types
const documentTypes = [
  {
    type: "identity_proof",
    label: "Identity Proof",
    description: "Aadhaar Card (Government Issued)",
    required: true,
    icon: <VerifiedBadgeIcon />,
    helpText: "Upload a clear, colored scan of your Aadhaar card showing all details",
    acceptedFormats: ["PDF", "JPG", "PNG"],
    maxSize: "5MB",
    priority: 1,
    estimatedReviewTime: "2-4 hours",
  },
  {
    type: "pan_card",
    label: "PAN Card",
    description: "UTIITSL or NSDL Permanent Account Number",
    required: true,
    icon: <ShieldIcon />,
    helpText: "Upload your PAN card issued by Income Tax Department",
    acceptedFormats: ["PDF", "JPG", "PNG"],
    maxSize: "5MB",
    priority: 2,
    estimatedReviewTime: "2-4 hours",
  },
  {
    type: "address_proof",
    label: "Address Proof",
    description: "Passport / Voter ID / Driving License / Utility Bill",
    required: true,
    icon: <SecurityIcon />,
    helpText: "Must show your current residential address clearly",
    acceptedFormats: ["PDF", "JPG", "PNG"],
    maxSize: "5MB",
    priority: 3,
    estimatedReviewTime: "4-6 hours",
  },
  {
    type: "education_certificates",
    label: "Education Certificates",
    description: "Highest qualification - Degree/Diploma certificates",
    required: true,
    icon: <AssessmentIcon />,
    helpText: "Upload your highest educational qualification certificate",
    acceptedFormats: ["PDF"],
    maxSize: "10MB",
    priority: 4,
    estimatedReviewTime: "6-8 hours",
  },
  {
    type: "experience_certificates",
    label: "Experience Certificates",
    description: "Employment letters from previous companies",
    required: false,
    icon: <TimelineIcon />,
    helpText: "Upload relieving letters or experience certificates (if applicable)",
    acceptedFormats: ["PDF"],
    maxSize: "10MB",
    priority: 5,
    estimatedReviewTime: "6-8 hours",
  },
  {
    type: "photo",
    label: "Professional Photograph",
    description: "Recent passport-size photograph",
    required: true,
    icon: <ImageIcon />,
    helpText: "Clear, professional photo with plain background",
    acceptedFormats: ["JPG", "PNG"],
    maxSize: "2MB",
    priority: 6,
    estimatedReviewTime: "1-2 hours",
  },
];

// Preview Dialog Component
const DocumentPreviewDialog = ({ open, onClose, document }) => {
  if (!document) return null;

  const isPDF = document.file_type === 'application/pdf';
  const isImage = document.file_type?.startsWith('image/');

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '2px solid rgba(102, 126, 234, 0.1)',
        pb: 2,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ 
            bgcolor: 'rgba(102, 126, 234, 0.1)', 
            color: '#667eea',
            width: 48,
            height: 48,
          }}>
            {isPDF ? <PdfIcon /> : <ImageIcon />}
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Document Preview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {document.document_type?.replace(/_/g, ' ').toUpperCase()}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 3, minHeight: 400 }}>
        {isImage ? (
          <Box
            component="img"
            src={document.document_url}
            alt="Document preview"
            sx={{
              width: '100%',
              height: 'auto',
              borderRadius: 2,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            }}
          />
        ) : isPDF ? (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            height: 400,
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
            borderRadius: 2,
          }}>
            <PdfIcon sx={{ fontSize: 120, color: '#667eea', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              PDF Document
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {document.file_name}
            </Typography>
          </Box>
        ) : null}
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: '2px solid rgba(102, 126, 234, 0.1)' }}>
        <Button onClick={onClose} sx={{ textTransform: 'none', fontWeight: 600 }}>
          Close
        </Button>
        <PremiumButton 
          startIcon={<DownloadIcon />}
          onClick={() => {
            const link = document.createElement('a');
            link.href = document.document_url;
            link.download = document.file_name || `${document.document_type}.${isPDF ? 'pdf' : 'jpg'}`;
            link.click();
          }}
        >
          Download
        </PremiumButton>
      </DialogActions>
    </Dialog>
  );
};

// Help Dialog Component
const HelpDialog = ({ open, onClose, docType }) => {
  if (!docType) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 2,
        borderBottom: '2px solid rgba(102, 126, 234, 0.1)',
      }}>
        <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
          <HelpIcon />
        </Avatar>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {docType.label} - Upload Guide
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Quick help for uploading this document
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 4 }}>
        <Stack spacing={3}>
          <InfoCard elevation={0}>
            <Box sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
              <InfoIcon sx={{ color: '#3b82f6', mt: 0.5 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Document Requirements
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {docType.helpText}
                </Typography>
              </Box>
            </Box>
          </InfoCard>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Accepted Formats
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {docType.acceptedFormats.map((format) => (
                <Chip 
                  key={format}
                  label={format}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    fontWeight: 600,
                  }}
                />
              ))}
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Upload Guidelines
            </Typography>
            <List dense>
              <ListItem>
                <ListItemIcon>
                  <Check sx={{ color: '#10b981' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={`File size must be under ${docType.maxSize}`}
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Check sx={{ color: '#10b981' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Document should be clear and readable"
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Check sx={{ color: '#10b981' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="All corners of the document must be visible"
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Check sx={{ color: '#10b981' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="No glare or shadows on the document"
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
            </List>
          </Box>

          <Alert 
            severity="info" 
            icon={<ScheduleIcon />}
            sx={{ borderRadius: 2 }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Estimated review time: {docType.estimatedReviewTime}
            </Typography>
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: '2px solid rgba(102, 126, 234, 0.1)' }}>
        <Button onClick={onClose} sx={{ textTransform: 'none', fontWeight: 600 }}>
          Got it
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Main Component
export default function PremiumDocumentVerification() {
  const [verifications, setVerifications] = useState([]);
  const [uploading, setUploading] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [alert, setAlert] = useState({ open: false, severity: 'info', message: '' });
  const [previewDialog, setPreviewDialog] = useState({ open: false, document: null });
  const [helpDialog, setHelpDialog] = useState({ open: false, docType: null });
  const [activeTab, setActiveTab] = useState(0);
  const [expandedCards, setExpandedCards] = useState({});
  const fileInputRefs = useRef({});

  // Initialize file input refs
  useEffect(() => {
    documentTypes.forEach(docType => {
      if (!fileInputRefs.current[docType.type]) {
        fileInputRefs.current[docType.type] = null;
      }
    });
  }, []);

  const handleAlert = useCallback((severity, message) => {
    setAlert({ open: true, severity, message });
    setTimeout(() => setAlert(prev => ({ ...prev, open: false })), 5000);
  }, []);

  const validateFile = useCallback((file, docType) => {
    const allowedTypes = {
      'application/pdf': 'PDF',
      'image/jpeg': 'JPG',
      'image/jpg': 'JPG',
      'image/png': 'PNG',
    };

    if (!allowedTypes[file.type]) {
      handleAlert('error', `❌ Invalid file type. Please upload: ${docType.acceptedFormats.join(', ')}`);
      return false;
    }

    const maxSizeBytes = parseInt(docType.maxSize) * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      handleAlert('error', `❌ File size too large. Maximum size: ${docType.maxSize}`);
      return false;
    }

    return true;
  }, [handleAlert]);

  const handleFileUpload = useCallback(async (file, documentType) => {
    const docType = documentTypes.find(d => d.type === documentType);
    if (!validateFile(file, docType)) return;

    try {
      setUploading(documentType);
      
      // Create file URL for preview
      const fileUrl = URL.createObjectURL(file);

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const existingVerification = verifications.find(v => v.document_type === documentType);

      const newVerification = {
        id: existingVerification?.id || Date.now().toString(),
        document_type: documentType,
        document_url: fileUrl,
        verification_status: "pending",
        created_at: existingVerification?.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
        resubmission_count: existingVerification ? existingVerification.resubmission_count + 1 : 0,
        file_name: file.name,
        file_size: file.size,
        file_type: file.type,
      };

      if (existingVerification) {
        setVerifications(prev =>
          prev.map(v =>
            v.document_type === documentType ? newVerification : v
          )
        );
        handleAlert('success', `✅ Document resubmitted successfully! Under review.`);
      } else {
        setVerifications(prev => [...prev, newVerification]);
        handleAlert('success', `✅ Document uploaded successfully! Verification in progress.`);
      }
    } catch (error) {
      console.error("Error uploading document:", error);
      handleAlert('error', '❌ Failed to upload document. Please try again.');
    } finally {
      setUploading(null);
    }
  }, [verifications, validateFile, handleAlert]);

  const handleDrop = useCallback((e, documentType) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(null);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file, documentType);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e, documentType) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(documentType);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(null);
  }, []);

  const handleDelete = useCallback((documentType) => {
    setVerifications(prev => prev.filter(v => v.document_type !== documentType));
    handleAlert('info', '🗑️ Document removed successfully');
  }, [handleAlert]);

  const handleFileInputChange = useCallback((e, documentType) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file, documentType);
    }
    // Reset input value to allow selecting same file again
    e.target.value = '';
  }, [handleFileUpload]);

  const triggerFileInput = useCallback((documentType) => {
    fileInputRefs.current[documentType]?.click();
  }, []);

  const getVerificationForType = useCallback((documentType) =>
    verifications.find(v => v.document_type === documentType),
  [verifications]);

  const getStatusConfig = useCallback((status) => {
    const config = {
      pending: {
        label: "Pending Verification",
        color: "warning",
        icon: <Clock />,
        description: "Your document is in queue for verification",
        bgColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
      },
      in_review: {
        label: "Under Review",
        color: "info",
        icon: <Eye />,
        description: "Our team is currently reviewing your document",
        bgColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgba(59, 130, 246, 0.3)',
      },
      approved: {
        label: "✓ Verified",
        color: "success",
        icon: <Check />,
        description: "Document verified and approved",
        bgColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: 'rgba(16, 185, 129, 0.3)',
      },
      rejected: {
        label: "Verification Failed",
        color: "error",
        icon: <X />,
        description: "Document requires resubmission",
        bgColor: 'rgba(239, 68, 68, 0.1)',
        borderColor: 'rgba(239, 68, 68, 0.3)',
      },
      requires_resubmission: {
        label: "Resubmission Required",
        color: "warning",
        icon: <RefreshCw />,
        description: "Please upload an updated document",
        bgColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
      },
    };
    return config[status] || config.pending;
  }, []);

  const calculateProgress = useCallback(() => {
    const requiredDocs = documentTypes.filter(doc => doc.required);
    const approvedDocs = requiredDocs.filter(doc => {
      const verification = getVerificationForType(doc.type);
      return verification?.verification_status === "approved";
    });
    return (approvedDocs.length / requiredDocs.length) * 100;
  }, [getVerificationForType]);

  const progress = calculateProgress();
  const totalRequired = documentTypes.filter(doc => doc.required).length;
  const totalUploaded = verifications.length;
  const approvedCount = verifications.filter(v => v.verification_status === 'approved').length;
  const pendingCount = verifications.filter(v => v.verification_status === 'pending').length;
  const rejectedCount = verifications.filter(v => v.verification_status === 'rejected').length;

  const getFilteredDocuments = useCallback(() => {
    if (activeTab === 0) return documentTypes;
    if (activeTab === 1) return documentTypes.filter(d => getVerificationForType(d.type)?.verification_status === 'approved');
    if (activeTab === 2) return documentTypes.filter(d => {
      const v = getVerificationForType(d.type);
      return v && ['pending', 'in_review'].includes(v.verification_status);
    });
    if (activeTab === 3) return documentTypes.filter(d => {
      const v = getVerificationForType(d.type);
      return v && ['rejected', 'requires_resubmission'].includes(v.verification_status);
    });
    return documentTypes;
  }, [activeTab, getVerificationForType]);

  const toggleExpanded = useCallback((docType) => {
    setExpandedCards(prev => ({ ...prev, [docType]: !prev[docType] }));
  }, []);

  return (
    <GradientBackground>
      <Container maxWidth="xl">
        {/* Alert Snackbar */}
        <Snackbar
          open={alert.open}
          autoHideDuration={5000}
          onClose={() => setAlert(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          sx={{ mt: 8 }}
        >
          <Alert
            severity={alert.severity}
            onClose={() => setAlert(prev => ({ ...prev, open: false }))}
            icon={
              alert.severity === 'success' ? <CheckCircleOutlineIcon /> :
              alert.severity === 'error' ? <ErrorIcon /> :
              alert.severity === 'warning' ? <WarningIcon /> :
              <InfoIcon />
            }
            sx={{
              borderRadius: '16px',
              backdropFilter: 'blur(20px)',
              background: alert.severity === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : alert.severity === 'error' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : alert.severity === 'warning' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.25)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              '& .MuiAlert-icon': { color: '#fff' },
              '& .MuiAlert-action': { color: '#fff' },
            }}
          >
            {alert.message}
          </Alert>
        </Snackbar>

        {/* Hero Section */}
        <HeroCard elevation={0}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                <AnimatedAvatar>
                  <VerifiedIcon sx={{ fontSize: 40 }} />
                </AnimatedAvatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#1e293b' }}>
                    Document Verification Center
                  </Typography>
                  <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, mb: 2 }}>
                    Secure, Fast & Reliable Document Verification
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Chip 
                      icon={<LockIcon />}
                      label="256-bit SSL Encryption"
                      sx={{ 
                        bgcolor: 'rgba(16, 185, 129, 0.1)',
                        color: '#059669',
                        fontWeight: 600,
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                      }}
                    />
                    <Chip 
                      icon={<CheckCircleOutlineIcon />}
                      label="ISO 27001 Certified"
                      sx={{ 
                        bgcolor: 'rgba(59, 130, 246, 0.1)',
                        color: '#2563eb',
                        fontWeight: 600,
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper 
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  border: '2px solid rgba(102, 126, 234, 0.2)',
                }}
              >
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#667eea' }}>
                  Quick Statistics
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box textAlign="center">
                      <Typography variant="h4" sx={{ fontWeight: 800, color: '#667eea' }}>
                        {totalUploaded}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        Uploaded
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box textAlign="center">
                      <Typography variant="h4" sx={{ fontWeight: 800, color: '#10b981' }}>
                        {approvedCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        Verified
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box textAlign="center">
                      <Typography variant="h4" sx={{ fontWeight: 800, color: '#f59e0b' }}>
                        {pendingCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        Pending
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box textAlign="center">
                      <Typography variant="h4" sx={{ fontWeight: 800, color: '#ef4444' }}>
                        {rejectedCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        Action Needed
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>

          {/* Progress Section */}
          <Box sx={{ mt: 5 }}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 4,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                border: '2px solid rgba(102, 126, 234, 0.15)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                  backgroundSize: '200% 100%',
                  animation: `${shimmer} 3s linear infinite`,
                },
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', width: 48, height: 48 }}>
                    <TrendingUpIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Overall Verification Progress
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {approvedCount} of {totalRequired} required documents verified
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {Math.round(progress)}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Complete
                  </Typography>
                </Box>
              </Box>
              
              <StyledLinearProgress variant="determinate" value={progress} />

              {progress === 100 && (
                <Alert
                  severity="success"
                  icon={<CloudDoneIcon sx={{ fontSize: 32 }} />}
                  sx={{
                    mt: 4,
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    padding: '20px 24px',
                    boxShadow: '0 12px 40px rgba(16, 185, 129, 0.4)',
                    border: '3px solid rgba(255, 255, 255, 0.4)',
                    animation: `${scaleIn} 0.6s ease-out`,
                    '& .MuiAlert-icon': { color: '#ffffff', fontSize: 32 },
                  }}
                >
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                      🎉 Congratulations! Profile Complete
                    </Typography>
                    <Typography variant="body2">
                      All required documents have been successfully verified. Your profile is now 100% complete!
                    </Typography>
                  </Box>
                </Alert>
              )}
            </Paper>
          </Box>
        </HeroCard>

        {/* Tabs Section */}
        <Box sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              p: 1,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                borderRadius: 2,
                minHeight: 56,
                transition: 'all 0.3s ease',
                '&.Mui-selected': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                },
              },
            }}
          >
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DocumentIcon />
                  All Documents ({documentTypes.length})
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Check />
                  Verified ({approvedCount})
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Clock />
                  Pending ({pendingCount})
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <WarningIcon />
                  Action Needed ({rejectedCount})
                </Box>
              } 
            />
          </Tabs>
        </Box>

        {/* Document Cards */}
        <Grid container spacing={3}>
          {getFilteredDocuments()
            .sort((a, b) => a.priority - b.priority)
            .map((docType) => {
              const verification = getVerificationForType(docType.type);
              const isExpanded = expandedCards[docType.type];
              const statusConfig = verification ? getStatusConfig(verification.verification_status) : null;

              return (
                <Grid item xs={12} md={6} lg={4} key={docType.type}>
                  <DocumentCard status={verification?.verification_status}>
                    <CardHeader
                      avatar={
                        <Badge
                          overlap="circular"
                          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                          badgeContent={
                            verification?.verification_status === 'approved' ? (
                              <Check sx={{ 
                                bgcolor: '#10b981', 
                                borderRadius: '50%',
                                p: 0.5,
                                color: '#fff',
                                fontSize: 16,
                              }} />
                            ) : docType.required ? (
                              <Box sx={{
                                width: 20,
                                height: 20,
                                bgcolor: '#ef4444',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                color: '#fff',
                              }}>
                                !
                              </Box>
                            ) : null
                          }
                        >
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              background: verification?.verification_status === 'approved'
                                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                            }}
                          >
                            {docType.icon}
                          </Avatar>
                        </Badge>
                      }
                      action={
                        <Tooltip title="Help">
                          <IconButton
                            onClick={() => setHelpDialog({ open: true, docType })}
                            sx={{
                              bgcolor: 'rgba(102, 126, 234, 0.1)',
                              '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                            }}
                          >
                            <HelpIcon sx={{ color: '#667eea' }} />
                          </IconButton>
                        </Tooltip>
                      }
                      title={
                        <Box>
                          <Box display="flex" alignItems="center" gap={1.5} flexWrap="wrap" mb={1}>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                              {docType.label}
                            </Typography>
                            {docType.required && (
                              <Chip
                                label="Required"
                                size="small"
                                sx={{
                                  borderRadius: 2,
                                  fontWeight: 700,
                                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                  color: '#ffffff',
                                  fontSize: '0.7rem',
                                  height: 24,
                                }}
                              />
                            )}
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.85rem' }}>
                            {docType.description}
                          </Typography>
                        </Box>
                      }
                      sx={{ pb: 1, pt: 3 }}
                    />

                    <CardContent sx={{ pt: 2, pb: 2 }}>
                      {/* Hidden file input */}
                      <input
                        ref={ref => fileInputRefs.current[docType.type] = ref}
                        type="file"
                        style={{ display: 'none' }}
                        accept={docType.acceptedFormats.map(f => {
                          if (f === 'PDF') return '.pdf';
                          if (f === 'JPG') return '.jpg,.jpeg';
                          if (f === 'PNG') return '.png';
                          return '';
                        }).join(',')}
                        onChange={(e) => handleFileInputChange(e, docType.type)}
                      />

                      {verification ? (
                        <Box>
                          <Box sx={{ mb: 2 }}>
                            <StatusChip
                              icon={statusConfig.icon}
                              label={statusConfig.label}
                              statuscolor={statusConfig.color}
                              size="small"
                            />
                          </Box>

                          <Paper
                            elevation={0}
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              bgcolor: statusConfig.bgColor,
                              border: `2px solid ${statusConfig.borderColor}`,
                              mb: 2,
                            }}
                          >
                            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', display: 'block', mb: 1 }}>
                              {statusConfig.description}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">
                                Updated: {new Date(verification.updated_at || verification.created_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </Typography>
                            </Box>
                          </Paper>

                          {/* Expandable Details */}
                          <Box>
                            <Button
                              fullWidth
                              size="small"
                              onClick={() => toggleExpanded(docType.type)}
                              endIcon={isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                              sx={{
                                textTransform: 'none',
                                fontWeight: 600,
                                color: '#667eea',
                                justifyContent: 'space-between',
                              }}
                            >
                              {isExpanded ? 'Hide Details' : 'Show Details'}
                            </Button>
                            <Collapse in={isExpanded}>
                              <Box sx={{ mt: 2 }}>
                                {verification.file_name && (
                                  <Box sx={{ mb: 2 }}>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                                      File Name
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                      {verification.file_name}
                                    </Typography>
                                  </Box>
                                )}
                                {verification.file_size && (
                                  <Box sx={{ mb: 2 }}>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                                      File Size
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                      {(verification.file_size / (1024 * 1024)).toFixed(2)} MB
                                    </Typography>
                                  </Box>
                                )}
                                {verification.resubmission_count > 0 && (
                                  <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                                      Submission Count
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                      {verification.resubmission_count + 1} times
                                    </Typography>
                                  </Box>
                                )}
                              </Box>
                            </Collapse>
                          </Box>

                          {verification.feedback && (
                            <Alert
                              severity="info"
                              icon={<AdminIcon />}
                              sx={{
                                mt: 2,
                                borderRadius: 2,
                                background: 'rgba(59, 130, 246, 0.1)',
                                border: '1px solid rgba(59, 130, 246, 0.3)',
                              }}
                            >
                              <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                                Admin Feedback
                              </Typography>
                              <Typography variant="body2">{verification.feedback}</Typography>
                            </Alert>
                          )}

                          {verification.rejection_reason && (
                            <Alert
                              severity="error"
                              icon={<ErrorIcon />}
                              sx={{
                                mt: 2,
                                borderRadius: 2,
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                              }}
                            >
                              <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                                Rejection Reason
                              </Typography>
                              <Typography variant="body2">{verification.rejection_reason}</Typography>
                            </Alert>
                          )}
                        </Box>
                      ) : (
                        <UploadZone
                          isDragging={dragOver === docType.type}
                          onDragOver={(e) => handleDragOver(e, docType.type)}
                          onDragLeave={handleDragLeave}
                          onDrop={(e) => handleDrop(e, docType.type)}
                          onClick={() => triggerFileInput(docType.type)}
                        >
                          <Upload sx={{ fontSize: 56, color: '#cbd5e1', mb: 2 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
                            {dragOver === docType.type ? 'Drop file here' : 'Click or drag file here'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                            {docType.acceptedFormats.join(', ')} • Max {docType.maxSize}
                          </Typography>
                        </UploadZone>
                      )}
                    </CardContent>

                    <CardActions sx={{ p: 2.5, pt: 0, gap: 1 }}>
                      {verification && (
                        <>
                          <Tooltip title="Preview Document">
                            <IconButton
                              onClick={() => setPreviewDialog({ open: true, document: verification })}
                              sx={{
                                bgcolor: 'rgba(102, 126, 234, 0.1)',
                                '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                              }}
                            >
                              <ZoomInIcon sx={{ color: '#667eea' }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              onClick={() => handleDelete(docType.type)}
                              sx={{
                                bgcolor: 'rgba(239, 68, 68, 0.1)',
                                '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.2)' },
                              }}
                            >
                              <DeleteIcon sx={{ color: '#ef4444' }} />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                      <PremiumButton
                        fullWidth
                        startIcon={
                          uploading === docType.type ? (
                            <CircularProgress size={20} sx={{ color: 'inherit' }} />
                          ) : (
                            <Upload />
                          )
                        }
                        onClick={() => triggerFileInput(docType.type)}
                        disabled={uploading === docType.type}
                      >
                        {uploading === docType.type
                          ? 'Uploading...'
                          : verification
                          ? 'Resubmit'
                          : 'Upload'}
                      </PremiumButton>
                    </CardActions>
                  </DocumentCard>
                </Grid>
              );
            })}
        </Grid>

        {/* Dialogs */}
        <DocumentPreviewDialog
          open={previewDialog.open}
          onClose={() => setPreviewDialog({ open: false, document: null })}
          document={previewDialog.document}
        />
        <HelpDialog
          open={helpDialog.open}
          onClose={() => setHelpDialog({ open: false, docType: null })}
          docType={helpDialog.docType}
        />
      </Container>
    </GradientBackground>
  );
}