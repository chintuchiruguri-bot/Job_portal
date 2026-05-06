// ================================================================
// ERROR BOUNDARY COMPONENT
// Employer Dashboard - Error Handling & Recovery
// Features: Error catching, Logging, Fallback UI, Recovery
// ================================================================

import React, { Component } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
  Alert,
  Collapse,
  IconButton,
  Divider,
  Chip,
} from '@mui/material';
import {
  Error as ErrorIcon,
  Refresh as RefreshIcon,
  Home as HomeIcon,
  BugReport as BugReportIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  ContentCopy as CopyIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

// ============================================
// ERROR BOUNDARY CLASS COMPONENT
// ============================================

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
      copied: false,
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    // Update state with error details
    this.setState({
      error,
      errorInfo,
    });

    // Log to error reporting service (e.g., Sentry, LogRocket)
    this.logErrorToService(error, errorInfo);
  }

  logErrorToService = (error, errorInfo) => {
    // In production, send to error tracking service
    if (process.env.NODE_ENV === 'production') {
      // Example: Sentry.captureException(error, { extra: errorInfo });
      console.log('Error logged to service:', {
        error: error.toString(),
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    }
  };

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
      copied: false,
    });
  };

  handleRefresh = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/dashboard';
  };

  toggleDetails = () => {
    this.setState(prevState => ({
      showDetails: !prevState.showDetails,
    }));
  };

  copyErrorDetails = () => {
    const { error, errorInfo } = this.state;
    const errorDetails = `
Error: ${error?.toString()}

Component Stack:
${errorInfo?.componentStack}

Timestamp: ${new Date().toISOString()}
URL: ${window.location.href}
User Agent: ${navigator.userAgent}
    `.trim();

    navigator.clipboard.writeText(errorDetails).then(() => {
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2000);
    });
  };

  render() {
    const { hasError, error, errorInfo, showDetails, copied } = this.state;
    const { children, fallback, showResetButton = true } = this.props;

    if (hasError) {
      // Custom fallback UI if provided
      if (fallback) {
        return fallback;
      }

      // Default error UI
      return (
        <ErrorFallbackUI
          error={error}
          errorInfo={errorInfo}
          showDetails={showDetails}
          copied={copied}
          onReset={this.handleReset}
          onRefresh={this.handleRefresh}
          onGoHome={this.handleGoHome}
          onToggleDetails={this.toggleDetails}
          onCopyError={this.copyErrorDetails}
          showResetButton={showResetButton}
        />
      );
    }

    return children;
  }
}

// ============================================
// ERROR FALLBACK UI COMPONENT
// ============================================

const ErrorFallbackUI = ({
  error,
  errorInfo,
  showDetails,
  copied,
  onReset,
  onRefresh,
  onGoHome,
  onToggleDetails,
  onCopyError,
  showResetButton,
}) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: 'center',
          }}
        >
          {/* Error Icon */}
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: 'error.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              mb: 3,
            }}
          >
            <ErrorIcon sx={{ fontSize: 60, color: 'error.main' }} />
          </Box>

          {/* Error Title */}
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, color: 'error.main' }}>
            Oops! Something went wrong
          </Typography>

          {/* Error Description */}
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            We're sorry for the inconvenience. An unexpected error has occurred.
            <br />
            Our team has been notified and is working on a fix.
          </Typography>

          {/* Error Message */}
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                textAlign: 'left',
                '& .MuiAlert-message': {
                  width: '100%',
                },
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Error Details:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  wordBreak: 'break-word',
                }}
              >
                {error.toString()}
              </Typography>
            </Alert>
          )}

          {/* Action Buttons */}
          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 3 }}>
            {showResetButton && (
              <Button
                variant="contained"
                color="primary"
                startIcon={<RefreshIcon />}
                onClick={onReset}
                size="large"
              >
                Try Again
              </Button>
            )}
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={onRefresh}
              size="large"
            >
              Reload Page
            </Button>
            <Button
              variant="outlined"
              startIcon={<HomeIcon />}
              onClick={onGoHome}
              size="large"
            >
              Go to Dashboard
            </Button>
          </Stack>

          <Divider sx={{ my: 3 }} />

          {/* Technical Details Toggle */}
          <Box>
            <Button
              startIcon={<BugReportIcon />}
              endIcon={showDetails ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              onClick={onToggleDetails}
              size="small"
              color="inherit"
            >
              {showDetails ? 'Hide' : 'Show'} Technical Details
            </Button>

            <Collapse in={showDetails}>
              <Paper
                variant="outlined"
                sx={{
                  mt: 2,
                  p: 2,
                  textAlign: 'left',
                  bgcolor: 'grey.50',
                  maxHeight: 400,
                  overflowY: 'auto',
                }}
              >
                {/* Error Info */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                    Error:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: 'monospace',
                      fontSize: '0.75rem',
                      color: 'error.main',
                      p: 1,
                      bgcolor: 'background.paper',
                      borderRadius: 1,
                      wordBreak: 'break-word',
                    }}
                  >
                    {error?.toString()}
                  </Typography>
                </Box>

                {/* Component Stack */}
                {errorInfo?.componentStack && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Component Stack:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: '0.75rem',
                        whiteSpace: 'pre-wrap',
                        p: 1,
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        wordBreak: 'break-word',
                      }}
                    >
                      {errorInfo.componentStack}
                    </Typography>
                  </Box>
                )}

                {/* Additional Info */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                    Additional Information:
                  </Typography>
                  <Stack spacing={1}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label="Timestamp" size="small" />
                      <Typography variant="body2">{new Date().toISOString()}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label="URL" size="small" />
                      <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                        {window.location.href}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label="User Agent" size="small" />
                      <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                        {navigator.userAgent}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                {/* Copy Button */}
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={copied ? <CheckCircleIcon /> : <CopyIcon />}
                  onClick={onCopyError}
                  fullWidth
                  color={copied ? 'success' : 'primary'}
                >
                  {copied ? 'Copied!' : 'Copy Error Details'}
                </Button>
              </Paper>
            </Collapse>
          </Box>

          {/* Help Text */}
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
            If this problem persists, please contact support with the error details above.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

// ============================================
// MINI ERROR BOUNDARY (For Components)
// ============================================

export class MiniErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('MiniErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          severity="error"
          sx={{ m: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => this.setState({ hasError: false })}
            >
              Retry
            </Button>
          }
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Component Error
          </Typography>
          <Typography variant="body2">
            This component failed to load. Click retry to try again.
          </Typography>
        </Alert>
      );
    }

    return this.props.children;
  }
}

// ============================================
// ASYNC ERROR BOUNDARY (For Async Operations)
// ============================================

export class AsyncErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('AsyncErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <ErrorIcon sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Failed to load data
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {this.state.error?.message || 'An error occurred while fetching data.'}
          </Typography>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={this.handleRetry}
          >
            Retry
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

// ============================================
// ERROR BOUNDARY HOC (Higher Order Component)
// ============================================

export const withErrorBoundary = (Component, errorBoundaryProps = {}) => {
  return function WithErrorBoundary(props) {
    return (
      <ErrorBoundary {...errorBoundaryProps}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
};

export default ErrorBoundary;