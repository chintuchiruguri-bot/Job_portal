// ================================================================
// CONFIRM DIALOG COMPONENT
// Employer Dashboard - Confirmation Dialogs
// Features: Multiple variants, Custom actions, Animations, Icons
// ================================================================

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  IconButton,
  Box,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Alert,
  Stack,
  Slide,
  Fade,
  CircularProgress,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Close as CloseIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  HelpOutline as HelpIcon,
  Delete as DeleteIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Block as BlockIcon,
  Archive as ArchiveIcon,
} from '@mui/icons-material';

// ============================================
// TRANSITIONS
// ============================================

const SlideTransition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const FadeTransition = React.forwardRef(function Transition(props, ref) {
  return <Fade ref={ref} {...props} />;
});

// ============================================
// STYLED COMPONENTS
// ============================================

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: 16,
    padding: theme.spacing(1),
  },
}));

const IconContainer = styled(Box)(({ theme, variant }) => {
  const colors = {
    error: theme.palette.error.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
    success: theme.palette.success.main,
    default: theme.palette.primary.main,
  };

  return {
    width: 80,
    height: 80,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    marginBottom: theme.spacing(2),
    backgroundColor: alpha(colors[variant] || colors.default, 0.1),
    color: colors[variant] || colors.default,
  };
});

// ============================================
// MAIN COMPONENT
// ============================================

const ConfirmDialog = ({
  open = false,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default', // default, error, warning, info, success
  icon = null,
  showIcon = true,
  maxWidth = 'sm',
  fullWidth = true,
  disableBackdropClick = false,
  disableEscapeKeyDown = false,
  confirmColor = 'primary',
  cancelColor = 'inherit',
  loading = false,
  disabled = false,
  requireConfirmation = false, // Require typing "CONFIRM" or checkbox
  confirmationText = 'CONFIRM',
  showCheckbox = false,
  checkboxLabel = 'I understand the consequences',
  additionalContent = null,
  transition = 'slide', // slide, fade
  showCloseButton = true,
  ...props
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [confirmationInput, setConfirmationInput] = useState('');
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  // Get icon based on variant
  const getIcon = () => {
    if (icon) return icon;

    const iconMap = {
      error: <ErrorIcon sx={{ fontSize: 48 }} />,
      warning: <WarningIcon sx={{ fontSize: 48 }} />,
      info: <InfoIcon sx={{ fontSize: 48 }} />,
      success: <CheckCircleIcon sx={{ fontSize: 48 }} />,
      default: <HelpIcon sx={{ fontSize: 48 }} />,
    };

    return iconMap[variant] || iconMap.default;
  };

  // Check if confirm button should be disabled
  const isConfirmDisabled = () => {
    if (disabled || loading) return true;
    if (requireConfirmation && confirmationInput !== confirmationText) return true;
    if (showCheckbox && !checkboxChecked) return true;
    return false;
  };

  // Handle confirm
  const handleConfirm = async () => {
    if (onConfirm) {
      await onConfirm();
    }
    handleClose();
  };

  // Handle close
  const handleClose = (event, reason) => {
    if (reason === 'backdropClick' && disableBackdropClick) return;
    if (reason === 'escapeKeyDown' && disableEscapeKeyDown) return;
    
    // Reset state
    setConfirmationInput('');
    setCheckboxChecked(false);
    
    if (onClose) {
      onClose();
    }
  };

  // Get transition component
  const TransitionComponent = transition === 'fade' ? FadeTransition : SlideTransition;

  return (
    <StyledDialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      TransitionComponent={TransitionComponent}
      fullScreen={isMobile}
      {...props}
    >
      {/* Close Button */}
      {showCloseButton && (
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'grey.500',
          }}
        >
          <CloseIcon />
        </IconButton>
      )}

      {/* Dialog Content */}
      <Box sx={{ p: 2, pt: showCloseButton ? 4 : 2 }}>
        {/* Icon */}
        {showIcon && (
          <IconContainer variant={variant}>
            {getIcon()}
          </IconContainer>
        )}

        {/* Title */}
        <DialogTitle sx={{ p: 0, mb: 2, textAlign: 'center' }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
        </DialogTitle>

        {/* Content */}
        <DialogContent sx={{ p: 0, mb: 3 }}>
          <DialogContentText
            sx={{
              textAlign: 'center',
              color: 'text.primary',
              fontSize: '1rem',
              mb: additionalContent ? 2 : 0,
            }}
          >
            {message}
          </DialogContentText>

          {/* Additional Content */}
          {additionalContent && (
            <Box sx={{ mt: 2 }}>
              {additionalContent}
            </Box>
          )}

          {/* Confirmation Input */}
          {requireConfirmation && (
            <Box sx={{ mt: 2 }}>
              <Alert severity="warning" sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Type <strong>{confirmationText}</strong> to confirm this action
                </Typography>
              </Alert>
              <TextField
                fullWidth
                placeholder={`Type ${confirmationText}`}
                value={confirmationInput}
                onChange={(e) => setConfirmationInput(e.target.value)}
                variant="outlined"
                autoFocus
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
            </Box>
          )}

          {/* Checkbox Confirmation */}
          {showCheckbox && (
            <Box sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={checkboxChecked}
                    onChange={(e) => setCheckboxChecked(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Typography variant="body2">
                    {checkboxLabel}
                  </Typography>
                }
              />
            </Box>
          )}
        </DialogContent>

        {/* Actions */}
        <DialogActions sx={{ p: 0, justifyContent: 'center', gap: 1 }}>
          <Button
            onClick={handleClose}
            color={cancelColor}
            variant="outlined"
            size="large"
            disabled={loading}
            sx={{ minWidth: 120 }}
          >
            {cancelText}
          </Button>
          <Button
            onClick={handleConfirm}
            color={confirmColor}
            variant="contained"
            size="large"
            disabled={isConfirmDisabled()}
            startIcon={loading && <CircularProgress size={20} color="inherit" />}
            sx={{ minWidth: 120 }}
          >
            {loading ? 'Processing...' : confirmText}
          </Button>
        </DialogActions>
      </Box>
    </StyledDialog>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Delete Confirmation
export const DeleteConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  itemName = 'this item',
  requireConfirmation = true,
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete Confirmation"
      message={`Are you sure you want to delete ${itemName}? This action cannot be undone.`}
      confirmText="Delete"
      cancelText="Cancel"
      variant="error"
      icon={<DeleteIcon sx={{ fontSize: 48 }} />}
      confirmColor="error"
      requireConfirmation={requireConfirmation}
      confirmationText="DELETE"
      {...props}
    />
  );
};

// Archive Confirmation
export const ArchiveConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  itemName = 'this item',
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Archive Confirmation"
      message={`Are you sure you want to archive ${itemName}?`}
      confirmText="Archive"
      cancelText="Cancel"
      variant="warning"
      icon={<ArchiveIcon sx={{ fontSize: 48 }} />}
      confirmColor="warning"
      {...props}
    />
  );
};

// Block/Reject Confirmation
export const RejectConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  candidateName = 'this candidate',
  showReasonField = true,
  ...props
}) => {
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(reason);
    }
  };

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={handleConfirm}
      title="Reject Candidate"
      message={`Are you sure you want to reject ${candidateName}?`}
      confirmText="Reject"
      cancelText="Cancel"
      variant="error"
      icon={<BlockIcon sx={{ fontSize: 48 }} />}
      confirmColor="error"
      additionalContent={
        showReasonField && (
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Reason for rejection (optional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            variant="outlined"
            sx={{ mt: 2 }}
          />
        )
      }
      {...props}
    />
  );
};

// Send/Publish Confirmation
export const PublishConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title = 'Publish Confirmation',
  message = 'Are you sure you want to publish this?',
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={title}
      message={message}
      confirmText="Publish"
      cancelText="Cancel"
      variant="success"
      icon={<SendIcon sx={{ fontSize: 48 }} />}
      confirmColor="success"
      {...props}
    />
  );
};

// Save Changes Confirmation
export const SaveConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  hasUnsavedChanges = true,
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Unsaved Changes"
      message="You have unsaved changes. Do you want to save them before leaving?"
      confirmText="Save Changes"
      cancelText="Discard"
      variant="warning"
      icon={<SaveIcon sx={{ fontSize: 48 }} />}
      confirmColor="primary"
      {...props}
    />
  );
};

// Discard Changes Confirmation
export const DiscardConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Discard Changes?"
      message="Are you sure you want to discard all changes? This action cannot be undone."
      confirmText="Discard"
      cancelText="Keep Editing"
      variant="warning"
      icon={<CancelIcon sx={{ fontSize: 48 }} />}
      confirmColor="error"
      showCheckbox
      checkboxLabel="I understand that all changes will be lost"
      {...props}
    />
  );
};

// Close Job Confirmation
export const CloseJobConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  jobTitle = 'this job',
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Close Job Posting"
      message={`Are you sure you want to close "${jobTitle}"? This will stop accepting new applications.`}
      confirmText="Close Job"
      cancelText="Cancel"
      variant="warning"
      icon={<ArchiveIcon sx={{ fontSize: 48 }} />}
      confirmColor="warning"
      showCheckbox
      checkboxLabel="I confirm this job should be closed"
      {...props}
    />
  );
};

// Send Bulk Emails Confirmation
export const BulkActionConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  action = 'action',
  count = 0,
  ...props
}) => {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={`Bulk ${action}`}
      message={`You are about to ${action.toLowerCase()} ${count} item(s). Are you sure you want to continue?`}
      confirmText={`${action} All`}
      cancelText="Cancel"
      variant="info"
      icon={<InfoIcon sx={{ fontSize: 48 }} />}
      confirmColor="primary"
      additionalContent={
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            This action will affect <strong>{count}</strong> selected item(s).
          </Typography>
        </Alert>
      }
      {...props}
    />
  );
};

// Hook for easy dialog management
export const useConfirmDialog = () => {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState({});

  const openDialog = (dialogConfig = {}) => {
    setConfig(dialogConfig);
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
    setConfig({});
  };

  return {
    open,
    config,
    openDialog,
    closeDialog,
  };
};

export default ConfirmDialog;