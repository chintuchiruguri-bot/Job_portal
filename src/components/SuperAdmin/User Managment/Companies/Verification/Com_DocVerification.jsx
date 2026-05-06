/**
 * ============================================================
 * 📄 DOCUMENT VERIFICATION - SUPER ADMIN PAGE
 * ============================================================
 * Company document verification center:
 * - PDF/Image document viewer with zoom
 * - Approve/Reject workflow
 * - Document type filtering (7 types)
 * - Company-wise organization
 * - Review notes and annotations
 * - Request re-upload functionality
 * - Bulk approval operations
 * - Document status tracking
 * - Export capabilities
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  TextareaAutosize,
  Badge,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Description as DocIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Refresh as ReuploadIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Business as BusinessIcon,
  EventNote as CalendarIcon,
  AttachFile as FileIcon,
  Comment as CommentIcon,
  Visibility as ViewIcon,
  VerifiedUser as VerifiedIcon,
  HourglassEmpty as PendingIcon,
  Error as RejectedIcon,
  Assessment as AssessmentIcon,
  CloudUpload as UploadIcon,
  Edit as EditIcon,
  Info as InfoIcon,
  Category as CategoryIcon,
  Schedule as TimeIcon,
  InsertDriveFile as PDFIcon,
  Image as ImageIcon,
  CheckBox as CheckBoxIcon,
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

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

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

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    verified: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    rejected: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    reupload: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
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

const DocumentViewer = styled(Box)(({ theme }) => ({
  background: 'rgba(0, 0, 0, 0.5)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  minHeight: 400,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'auto',
}));

const ReviewNotes = styled(TextareaAutosize)(({ theme }) => ({
  width: '100%',
  minHeight: 100,
  padding: theme.spacing(1.5),
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 8,
  color: '#fff',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  resize: 'vertical',
  '&:focus': {
    outline: 'none',
    border: '1px solid #667eea',
  },
}));

// ============================================================
// DOCUMENT TYPES & REJECTION REASONS
// ============================================================

const documentTypes = [
  { id: 'registration', label: 'Company Registration Certificate', icon: DocIcon },
  { id: 'gst', label: 'GST Certificate', icon: AssessmentIcon },
  { id: 'pan', label: 'PAN Card', icon: DocIcon },
  { id: 'address', label: 'Address Proof', icon: BusinessIcon },
  { id: 'bank', label: 'Bank Account Details', icon: AssessmentIcon },
  { id: 'id_proof', label: 'Director/Owner ID Proof', icon: DocIcon },
  { id: 'office', label: 'Office Photos', icon: ImageIcon },
];

const rejectionReasons = [
  'Unclear/Blurry Image',
  'Expired Document',
  'Information Mismatch',
  'Incomplete Details',
  'Fake/Fraudulent Document',
  'Wrong Document Type',
  'Poor Quality Scan',
  'Document Not Readable',
  'Other',
];

// ============================================================
// MOCK DATA - PENDING DOCUMENTS
// ============================================================

const mockDocuments = [
  {
    id: 1,
    documentType: 'registration',
    documentTypeName: 'Company Registration Certificate',
    companyId: 3,
    companyName: 'HealthCare Plus',
    uploadDate: '2024-01-20',
    fileSize: '2.4 MB',
    fileType: 'PDF',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'company_registration.pdf',
    daysWaiting: 4,
  },
  {
    id: 2,
    documentType: 'gst',
    documentTypeName: 'GST Certificate',
    companyId: 3,
    companyName: 'HealthCare Plus',
    uploadDate: '2024-01-20',
    fileSize: '1.8 MB',
    fileType: 'PDF',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'gst_certificate.pdf',
    daysWaiting: 4,
  },
  {
    id: 3,
    documentType: 'address',
    documentTypeName: 'Address Proof',
    companyId: 9,
    companyName: 'Media Productions House',
    uploadDate: '2024-01-21',
    fileSize: '3.2 MB',
    fileType: 'PDF',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'utility_bill.pdf',
    daysWaiting: 3,
  },
  {
    id: 4,
    documentType: 'bank',
    documentTypeName: 'Bank Account Details',
    companyId: 13,
    companyName: 'StartUp Innovations',
    uploadDate: '2024-01-22',
    fileSize: '1.5 MB',
    fileType: 'PDF',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'bank_statement.pdf',
    daysWaiting: 2,
  },
  {
    id: 5,
    documentType: 'id_proof',
    documentTypeName: 'Director ID Proof',
    companyId: 13,
    companyName: 'StartUp Innovations',
    uploadDate: '2024-01-22',
    fileSize: '0.8 MB',
    fileType: 'Image',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'director_aadhar.jpg',
    daysWaiting: 2,
  },
  {
    id: 6,
    documentType: 'office',
    documentTypeName: 'Office Photos',
    companyId: 9,
    companyName: 'Media Productions House',
    uploadDate: '2024-01-21',
    fileSize: '5.6 MB',
    fileType: 'Image',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'office_photos.jpg',
    daysWaiting: 3,
  },
  {
    id: 7,
    documentType: 'pan',
    documentTypeName: 'PAN Card',
    companyId: 5,
    companyName: 'EduTech Academy',
    uploadDate: '2024-01-19',
    fileSize: '0.5 MB',
    fileType: 'Image',
    status: 'pending',
    uploadedBy: 'Company Admin',
    reviewNotes: '',
    fileName: 'pan_card.jpg',
    daysWaiting: 5,
  },
  {
    id: 8,
    documentType: 'registration',
    documentTypeName: 'Company Registration Certificate',
    companyId: 1,
    companyName: 'Tech Innovations Pvt Ltd',
    uploadDate: '2023-01-10',
    fileSize: '2.1 MB',
    fileType: 'PDF',
    status: 'verified',
    uploadedBy: 'Company Admin',
    reviewNotes: 'All details verified. Document is authentic.',
    fileName: 'registration_cert.pdf',
    daysWaiting: 0,
    verifiedDate: '2023-01-12',
    verifiedBy: 'Rajesh Kumar',
  },
  {
    id: 9,
    documentType: 'gst',
    documentTypeName: 'GST Certificate',
    companyId: 7,
    companyName: 'Consulting Partners LLP',
    uploadDate: '2024-01-15',
    fileSize: '1.2 MB',
    fileType: 'PDF',
    status: 'rejected',
    uploadedBy: 'Company Admin',
    reviewNotes: 'Document expired. Please upload current GST certificate.',
    fileName: 'old_gst.pdf',
    daysWaiting: 0,
    rejectedDate: '2024-01-16',
    rejectedBy: 'Priya Sharma',
    rejectionReason: 'Expired Document',
  },
  {
    id: 10,
    documentType: 'address',
    documentTypeName: 'Address Proof',
    companyId: 7,
    companyName: 'Consulting Partners LLP',
    uploadDate: '2024-01-15',
    fileSize: '2.8 MB',
    fileType: 'Image',
    status: 'rejected',
    uploadedBy: 'Company Admin',
    reviewNotes: 'Image is too blurry. Cannot read the address clearly.',
    fileName: 'address_proof.jpg',
    daysWaiting: 0,
    rejectedDate: '2024-01-16',
    rejectedBy: 'Priya Sharma',
    rejectionReason: 'Unclear/Blurry Image',
  },
];

// Calculate statistics
const calculateStats = (documents) => {
  const pending = documents.filter(d => d.status === 'pending').length;
  const verified = documents.filter(d => d.status === 'verified').length;
  const rejected = documents.filter(d => d.status === 'rejected').length;
  const today = documents.filter(d => {
    const uploadDate = new Date(d.uploadDate);
    const now = new Date();
    return uploadDate.toDateString() === now.toDateString();
  }).length;

  const avgReviewTime = Math.round(
    documents.filter(d => d.status !== 'pending').reduce((sum, d) => sum + (d.daysWaiting || 2), 0) / 
    Math.max(documents.filter(d => d.status !== 'pending').length, 1)
  );

  return { pending, verified, rejected, today, avgReviewTime };
};

// ============================================================
// DOCUMENT REVIEW DIALOG
// ============================================================

const DocumentReviewDialog = ({ open, onClose, document, onApprove, onReject, onRequestReupload }) => {
  const [zoom, setZoom] = useState(100);
  const [reviewNotes, setReviewNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  if (!document) return null;

  const handleApprove = () => {
    onApprove(document.id, reviewNotes);
    onClose();
  };

  const handleReject = () => {
    if (!rejectionReason) {
      alert('Please select a rejection reason');
      return;
    }
    onReject(document.id, rejectionReason, reviewNotes);
    setRejectDialogOpen(false);
    onClose();
  };

  const handleRequestReupload = () => {
    onRequestReupload(document.id, reviewNotes);
    onClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="lg"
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
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Document Review
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {document.documentTypeName} - {document.companyName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <StatusBadge label={document.status.toUpperCase()} status={document.status} size="small" />
              <IconButton onClick={onClose} sx={{ color: '#fff' }}>
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={3}>
            {/* Left Side - Document Viewer */}
            <Grid item xs={12} md={8}>
              <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                  Document Preview
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="Zoom Out">
                    <ActionButton size="small" onClick={() => setZoom(Math.max(50, zoom - 10))}>
                      <ZoomOutIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                  <Chip
                    label={`${zoom}%`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      border: '1px solid #667eea',
                    }}
                  />
                  <Tooltip title="Zoom In">
                    <ActionButton size="small" onClick={() => setZoom(Math.min(200, zoom + 10))}>
                      <ZoomInIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                  <Tooltip title="Download">
                    <ActionButton size="small">
                      <DownloadIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                </Box>
              </Box>

              <DocumentViewer>
                <Box sx={{ textAlign: 'center', transform: `scale(${zoom / 100})` }}>
                  {document.fileType === 'PDF' ? (
                    <Box>
                      <PDFIcon sx={{ fontSize: 120, color: '#ef4444', mb: 2 }} />
                      <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                        {document.fileName}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 2 }}>
                        PDF Document • {document.fileSize}
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<ViewIcon />}
                        sx={{
                          borderColor: '#667eea',
                          color: '#667eea',
                          '&:hover': { borderColor: '#5568d3', background: 'rgba(102, 126, 234, 0.1)' },
                        }}
                      >
                        Open in New Tab
                      </Button>
                    </Box>
                  ) : (
                    <Box>
                      <ImageIcon sx={{ fontSize: 120, color: '#22c55e', mb: 2 }} />
                      <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                        {document.fileName}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 2 }}>
                        Image Document • {document.fileSize}
                      </Typography>
                      <Box
                        sx={{
                          width: 400,
                          height: 300,
                          bgcolor: 'rgba(255,255,255,0.05)',
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '2px dashed rgba(255,255,255,0.2)',
                        }}
                      >
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                          [Image Preview]
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Box>
              </DocumentViewer>
            </Grid>

            {/* Right Side - Document Info & Actions */}
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, mb: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                  Document Information
                </Typography>
                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <BusinessIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                    <ListItemText
                      primary="Company"
                      secondary={document.companyName}
                      primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                      secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.85rem' } }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <CategoryIcon sx={{ fontSize: 18, color: '#8b5cf6', mr: 1.5 }} />
                    <ListItemText
                      primary="Document Type"
                      secondary={document.documentTypeName}
                      primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                      secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.85rem' } }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <CalendarIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                    <ListItemText
                      primary="Upload Date"
                      secondary={new Date(document.uploadDate).toLocaleDateString()}
                      primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                      secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.85rem' } }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <FileIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                    <ListItemText
                      primary="File Info"
                      secondary={`${document.fileType} • ${document.fileSize}`}
                      primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                      secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.85rem' } }}
                    />
                  </ListItem>
                  {document.daysWaiting > 0 && (
                    <ListItem sx={{ px: 0 }}>
                      <TimeIcon sx={{ fontSize: 18, color: '#ef4444', mr: 1.5 }} />
                      <ListItemText
                        primary="Waiting"
                        secondary={`${document.daysWaiting} days`}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.85rem' } }}
                      />
                    </ListItem>
                  )}
                </List>
              </Paper>

              {document.status === 'pending' && (
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    <CommentIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    Review Notes (Optional)
                  </Typography>
                  <ReviewNotes
                    placeholder="Add any notes or comments about this document..."
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                  />
                </Paper>
              )}

              {(document.status === 'verified' || document.status === 'rejected') && document.reviewNotes && (
                <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                    Review Notes
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 1 }}>
                    {document.reviewNotes}
                  </Typography>
                  {document.verifiedBy && (
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Reviewed by: {document.verifiedBy}
                    </Typography>
                  )}
                  {document.rejectedBy && (
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Rejected by: {document.rejectedBy}
                    </Typography>
                  )}
                </Paper>
              )}
            </Grid>
          </Grid>
        </DialogContent>

        {document.status === 'pending' && (
          <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
            <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Close
            </Button>
            <Button
              variant="outlined"
              startIcon={<ReuploadIcon />}
              onClick={handleRequestReupload}
              sx={{
                borderColor: '#8b5cf6',
                color: '#8b5cf6',
                '&:hover': { borderColor: '#7c3aed', background: 'rgba(139, 92, 246, 0.1)' },
              }}
            >
              Request Re-upload
            </Button>
            <Button
              variant="outlined"
              startIcon={<RejectIcon />}
              onClick={() => setRejectDialogOpen(true)}
              sx={{
                borderColor: '#ef4444',
                color: '#ef4444',
                '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
              }}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              startIcon={<ApproveIcon />}
              onClick={handleApprove}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Approve Document
            </Button>
          </DialogActions>
        )}

        {document.status !== 'pending' && (
          <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
            <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Close
            </Button>
          </DialogActions>
        )}
      </Dialog>

      {/* Reject Dialog */}
      <Dialog
        open={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
            Reject Document
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Alert
            severity="warning"
            sx={{
              mb: 2,
              bgcolor: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              border: '1px solid #ef4444',
              '& .MuiAlert-icon': { color: '#ef4444' },
            }}
          >
            The company will be notified about the rejection
          </Alert>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Rejection Reason *</InputLabel>
            <StyledSelect
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              label="Rejection Reason *"
            >
              {rejectionReasons.map((reason) => (
                <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                  {reason}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>

          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
            Additional Comments (Optional)
          </Typography>
          <ReviewNotes
            placeholder="Provide specific details about the rejection..."
            value={reviewNotes}
            onChange={(e) => setReviewNotes(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
          <Button onClick={() => setRejectDialogOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleReject}
            sx={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' },
            }}
          >
            Confirm Rejection
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const DocumentVerification = () => {
  // State Management
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    status: 'pending',
    documentType: 'all',
    company: 'all',
  });

  const stats = calculateStats(mockDocuments);

  // Filtering & Search Logic
  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter(doc => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        doc.companyName.toLowerCase().includes(searchLower) ||
        doc.documentTypeName.toLowerCase().includes(searchLower) ||
        doc.fileName.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.status !== 'all' && doc.status !== filters.status) return false;
      if (filters.documentType !== 'all' && doc.documentType !== filters.documentType) return false;
      if (filters.company !== 'all' && doc.companyName !== filters.company) return false;

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedDocuments = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredDocuments.slice(start, start + rowsPerPage);
  }, [filteredDocuments, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedDocuments.filter(d => d.status === 'pending').map(d => d.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDocument = (document) => {
    setSelectedDocument(document);
    setReviewDialogOpen(true);
  };

  const handleApprove = (docId, notes) => {
    console.log('Approving document:', docId, notes);
    setSnackbar({
      open: true,
      message: '✅ Document approved successfully',
      severity: 'success'
    });
  };

  const handleReject = (docId, reason, notes) => {
    console.log('Rejecting document:', docId, reason, notes);
    setSnackbar({
      open: true,
      message: '❌ Document rejected',
      severity: 'error'
    });
  };

  const handleRequestReupload = (docId, notes) => {
    console.log('Requesting re-upload:', docId, notes);
    setSnackbar({
      open: true,
      message: '🔄 Re-upload request sent',
      severity: 'info'
    });
  };

  const handleBulkApprove = () => {
    console.log('Bulk approving documents:', selected);
    setSnackbar({
      open: true,
      message: `✅ ${selected.length} documents approved`,
      severity: 'success'
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredDocuments.length} documents to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique companies
  const uniqueCompanies = [...new Set(mockDocuments.map(d => d.companyName))];

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Pending Review
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.pending}
                </Typography>
              </Box>
              <Badge badgeContent={stats.pending} color="warning">
                <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                  <PendingIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
                </Avatar>
              </Badge>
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
                  Verified Today
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.today}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <VerifiedIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Rejected
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.rejected}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <RejectedIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Avg Review Time
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.avgReviewTime}d
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <TimeIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <SearchField
          placeholder="Search by company, document type, filename..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Refresh">
            <ActionButton><RefreshIcon /></ActionButton>
          </Tooltip>

          <Tooltip title="Export">
            <ActionButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <ExportIcon />
            </ActionButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <MenuItem onClick={() => handleExport('excel')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
            </MenuItem>
            <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
            </MenuItem>
            <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Filters */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
            <StyledSelect
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              label="Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="pending" sx={{ color: '#fff' }}>Pending Review</MenuItem>
              <MenuItem value="verified" sx={{ color: '#fff' }}>Verified</MenuItem>
              <MenuItem value="rejected" sx={{ color: '#fff' }}>Rejected</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Document Type</InputLabel>
            <StyledSelect
              value={filters.documentType}
              onChange={(e) => setFilters({ ...filters, documentType: e.target.value })}
              label="Document Type"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Documents</MenuItem>
              {documentTypes.map((type) => (
                <MenuItem key={type.id} value={type.id} sx={{ color: '#fff' }}>
                  {type.label}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Company</InputLabel>
            <StyledSelect
              value={filters.company}
              onChange={(e) => setFilters({ ...filters, company: e.target.value })}
              label="Company"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Companies</MenuItem>
              {uniqueCompanies.map((company) => (
                <MenuItem key={company} value={company} sx={{ color: '#fff' }}>
                  {company}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>

      {selected.length > 0 && (
        <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2, border: '1px solid rgba(102, 126, 234, 0.3)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ color: '#fff' }}>
              {selected.length} documents selected
            </Typography>
            <Button
              size="small"
              startIcon={<CheckBoxIcon />}
              onClick={handleBulkApprove}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: '#fff',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Approve Selected
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );

  // ============================================================
  // RENDER TABLE VIEW
  // ============================================================
  const renderTableView = () => (
    <DataCard>
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={
                    paginatedDocuments.filter(d => d.status === 'pending').length > 0 &&
                    selected.length === paginatedDocuments.filter(d => d.status === 'pending').length
                  }
                  indeterminate={
                    selected.length > 0 &&
                    selected.length < paginatedDocuments.filter(d => d.status === 'pending').length
                  }
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Document</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Upload Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>File Info</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Waiting</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedDocuments.map((doc) => (
              <TableRow key={doc.id} hover>
                <TableCell padding="checkbox">
                  {doc.status === 'pending' && (
                    <Checkbox
                      checked={selected.includes(doc.id)}
                      onChange={() => handleSelectOne(doc.id)}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  )}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#667eea' }}>
                      {doc.fileType === 'PDF' ? <PDFIcon /> : <ImageIcon />}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {doc.documentTypeName}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {doc.fileName}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {doc.companyName}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(doc.uploadDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {doc.fileType}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {doc.fileSize}
                  </Typography>
                </TableCell>
                <TableCell>
                  <StatusBadge label={doc.status.toUpperCase()} status={doc.status} size="small" />
                </TableCell>
                <TableCell>
                  {doc.daysWaiting > 0 ? (
                    <Chip
                      label={`${doc.daysWaiting} days`}
                      size="small"
                      sx={{
                        bgcolor: doc.daysWaiting > 3 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(251, 191, 36, 0.2)',
                        color: doc.daysWaiting > 3 ? '#ef4444' : '#fbbf24',
                        border: `1px solid ${doc.daysWaiting > 3 ? '#ef4444' : '#fbbf24'}`,
                      }}
                    />
                  ) : (
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                      -
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Tooltip title="View & Review">
                    <ActionButton size="small" onClick={() => handleViewDocument(doc)}>
                      <ViewIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredDocuments.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          Document Verification
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Review and verify company documents for approval
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Table View */}
      {renderTableView()}

      {/* Document Review Dialog */}
      <DocumentReviewDialog
        open={reviewDialogOpen}
        onClose={() => setReviewDialogOpen(false)}
        document={selectedDocument}
        onApprove={handleApprove}
        onReject={handleReject}
        onRequestReupload={handleRequestReupload}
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
            background: {
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }[snackbar.severity],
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

export default DocumentVerification;