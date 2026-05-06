import React, { useState } from 'react';
import {
  Button,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
  Select,
  InputLabel,
  Radio,
  RadioGroup,
  Divider,
  Alert,
  CircularProgress,
  Stack,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  IconButton,
  Tooltip,
  Stepper,
  Step,
  StepLabel,
  LinearProgress,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  GetApp,
  PictureAsPdf,
  TableChart,
  Description,
  Code,
  ExpandMore,
  Close,
  Settings,
  Schedule,
  Email,
  CloudDownload,
  CheckCircle,
  Info,
  DateRange,
  Category,
  TrendingUp,
  Assessment,
  InsertChart,
  Business,
  People,
  Work,
  AttachMoney,
  Speed,
  Timeline,
  CalendarToday,
  SaveAlt,
} from '@mui/icons-material';

// Styled Components
const StyledButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: '#fff',
  padding: '10px 24px',
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '15px',
  boxShadow: `0 4px 14px 0 ${alpha(theme.palette.primary.main, 0.39)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
    boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.5)}`,
    transform: 'translateY(-2px)',
  },
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  padding: '12px 20px',
  borderRadius: '8px',
  margin: '4px 8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
    transform: 'translateX(4px)',
  },
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: '16px',
    padding: '8px',
    maxWidth: '700px',
    width: '100%',
  },
}));

const ExportFormatCard = styled(Paper)(({ theme, selected }) => ({
  padding: '20px',
  borderRadius: '12px',
  cursor: 'pointer',
  border: `2px solid ${selected ? theme.palette.primary.main : 'transparent'}`,
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.05) : theme.palette.background.paper,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const ExportButton = ({ 
  analyticsData = {},
  dashboardMetrics = {},
  onExportComplete,
  disabled = false 
}) => {
  // State Management
  const [anchorEl, setAnchorEl] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Export Configuration State
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf',
    dateRange: 'last30days',
    customStartDate: '',
    customEndDate: '',
    includedSections: {
      overview: true,
      jobAnalytics: true,
      candidateMetrics: true,
      interviewStats: true,
      performanceData: true,
      charts: true,
      detailedReports: false,
    },
    reportTemplate: 'comprehensive',
    includeCharts: true,
    includeComments: false,
    pageOrientation: 'portrait',
    emailReport: false,
    emailAddress: '',
    scheduleExport: false,
    scheduleFrequency: 'weekly',
  });

  // Export Format Options
  const exportFormats = [
    {
      id: 'pdf',
      label: 'PDF Document',
      icon: PictureAsPdf,
      description: 'Professional report with charts and formatting',
      color: '#D32F2F',
      fileSize: '~2-5 MB',
      features: ['Charts', 'Formatting', 'Professional Layout'],
    },
    {
      id: 'excel',
      label: 'Excel Spreadsheet',
      icon: TableChart,
      description: 'Detailed data tables for analysis',
      color: '#2E7D32',
      fileSize: '~1-3 MB',
      features: ['Formulas', 'Multiple Sheets', 'Pivot Tables'],
    },
    {
      id: 'csv',
      label: 'CSV File',
      icon: Description,
      description: 'Simple comma-separated data',
      color: '#1976D2',
      fileSize: '~500 KB',
      features: ['Universal', 'Lightweight', 'Easy Import'],
    },
    {
      id: 'json',
      label: 'JSON Data',
      icon: Code,
      description: 'Structured data for developers',
      color: '#F57C00',
      fileSize: '~300 KB',
      features: ['API Ready', 'Structured', 'Developer Friendly'],
    },
  ];

  // Report Templates
  const reportTemplates = [
    {
      id: 'comprehensive',
      name: 'Comprehensive Report',
      description: 'Full analytics with all metrics and charts',
      icon: Assessment,
      sections: ['Overview', 'Jobs', 'Candidates', 'Interviews', 'Performance'],
    },
    {
      id: 'executive',
      name: 'Executive Summary',
      description: 'High-level overview for leadership',
      icon: Business,
      sections: ['Key Metrics', 'Trends', 'Top Insights'],
    },
    {
      id: 'recruitment',
      name: 'Recruitment Report',
      description: 'Focused on hiring pipeline and candidates',
      icon: People,
      sections: ['Pipeline', 'Candidates', 'Time-to-Hire', 'Sources'],
    },
    {
      id: 'financial',
      name: 'Financial Report',
      description: 'Cost analysis and budget metrics',
      icon: AttachMoney,
      sections: ['Cost per Hire', 'Budget', 'ROI', 'Expenses'],
    },
    {
      id: 'performance',
      name: 'Performance Report',
      description: 'Team and process performance metrics',
      icon: Speed,
      sections: ['Team Stats', 'Efficiency', 'Quality Metrics'],
    },
  ];

  // Date Range Options
  const dateRanges = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'thismonth', label: 'This Month' },
    { value: 'thisquarter', label: 'This Quarter' },
    { value: 'thisyear', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' },
  ];

  // Schedule Frequency Options
  const scheduleFrequencies = [
    { value: 'daily', label: 'Daily', icon: CalendarToday },
    { value: 'weekly', label: 'Weekly', icon: DateRange },
    { value: 'monthly', label: 'Monthly', icon: Timeline },
    { value: 'quarterly', label: 'Quarterly', icon: TrendingUp },
  ];

  // Stepper Steps
  const steps = [
    'Select Format',
    'Configure Options',
    'Review & Export',
  ];

  // Event Handlers
  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleQuickExport = (format) => {
    handleMenuClose();
    // Quick export with default settings
    performExport(format, {
      ...exportConfig,
      format,
      reportTemplate: 'comprehensive',
    });
  };

  const handleAdvancedExport = () => {
    handleMenuClose();
    setOpenDialog(true);
    setActiveStep(0);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setActiveStep(0);
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleConfigChange = (field, value) => {
    setExportConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSectionToggle = (section) => {
    setExportConfig((prev) => ({
      ...prev,
      includedSections: {
        ...prev.includedSections,
        [section]: !prev.includedSections[section],
      },
    }));
  };

  // Export Functions
  const performExport = async (format = exportConfig.format, config = exportConfig) => {
    setExporting(true);

    try {
      // Simulate export process
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Generate export data based on format
      let exportData;
      let fileName;
      let mimeType;

      switch (format) {
        case 'pdf':
          exportData = generatePDFData(config);
          fileName = `analytics-report-${Date.now()}.pdf`;
          mimeType = 'application/pdf';
          break;

        case 'excel':
          exportData = generateExcelData(config);
          fileName = `analytics-report-${Date.now()}.xlsx`;
          mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
          break;

        case 'csv':
          exportData = generateCSVData(config);
          fileName = `analytics-report-${Date.now()}.csv`;
          mimeType = 'text/csv';
          break;

        case 'json':
          exportData = generateJSONData(config);
          fileName = `analytics-report-${Date.now()}.json`;
          mimeType = 'application/json';
          break;

        default:
          exportData = generatePDFData(config);
          fileName = `analytics-report-${Date.now()}.pdf`;
          mimeType = 'application/pdf';
      }

      // Create and download file
      downloadFile(exportData, fileName, mimeType);

      // Send email if configured
      if (config.emailReport && config.emailAddress) {
        await sendEmailReport(config.emailAddress, fileName);
      }

      // Setup scheduled export if configured
      if (config.scheduleExport) {
        setupScheduledExport(config);
      }

      setSnackbar({
        open: true,
        message: `Report exported successfully as ${format.toUpperCase()}!`,
        severity: 'success',
      });

      if (onExportComplete) {
        onExportComplete({ format, fileName, config });
      }

      handleDialogClose();
    } catch (error) {
      console.error('Export error:', error);
      setSnackbar({
        open: true,
        message: 'Export failed. Please try again.',
        severity: 'error',
      });
    } finally {
      setExporting(false);
    }
  };

  // Data Generation Functions
  const generatePDFData = (config) => {
    // Simulate PDF generation
    const content = {
      title: 'Analytics Report',
      dateRange: config.dateRange,
      template: config.reportTemplate,
      sections: Object.keys(config.includedSections).filter(
        (key) => config.includedSections[key]
      ),
      data: analyticsData,
      metrics: dashboardMetrics,
      generatedAt: new Date().toISOString(),
    };
    return JSON.stringify(content);
  };

  const generateExcelData = (config) => {
    // Simulate Excel generation
    const worksheets = [];
    
    if (config.includedSections.overview) {
      worksheets.push({
        name: 'Overview',
        data: [
          ['Metric', 'Value'],
          ['Total Jobs', dashboardMetrics.totalJobs || 0],
          ['Active Jobs', dashboardMetrics.activeJobs || 0],
          ['Total Candidates', dashboardMetrics.totalCandidates || 0],
          ['Interviews Scheduled', dashboardMetrics.interviewsScheduled || 0],
        ],
      });
    }

    if (config.includedSections.jobAnalytics) {
      worksheets.push({
        name: 'Job Analytics',
        data: [
          ['Job Title', 'Status', 'Applications', 'Views'],
          // Add job data here
        ],
      });
    }

    return JSON.stringify({ worksheets, config });
  };

  const generateCSVData = (config) => {
    // Simulate CSV generation
    let csv = 'Metric,Value\n';
    csv += `Total Jobs,${dashboardMetrics.totalJobs || 0}\n`;
    csv += `Active Jobs,${dashboardMetrics.activeJobs || 0}\n`;
    csv += `Total Candidates,${dashboardMetrics.totalCandidates || 0}\n`;
    csv += `Interviews Scheduled,${dashboardMetrics.interviewsScheduled || 0}\n`;
    return csv;
  };

  const generateJSONData = (config) => {
    // Simulate JSON generation
    return JSON.stringify(
      {
        report: {
          type: 'Analytics Report',
          format: 'json',
          template: config.reportTemplate,
          dateRange: config.dateRange,
          generatedAt: new Date().toISOString(),
          data: {
            overview: dashboardMetrics,
            analytics: analyticsData,
            sections: config.includedSections,
          },
        },
      },
      null,
      2
    );
  };

  const downloadFile = (data, fileName, mimeType) => {
    const blob = new Blob([data], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const sendEmailReport = async (email, fileName) => {
    // Simulate email sending
    console.log(`Sending report ${fileName} to ${email}`);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const setupScheduledExport = (config) => {
    // Simulate scheduled export setup
    console.log('Scheduled export configured:', config.scheduleFrequency);
  };

  // Render Step Content
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ py: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
              Choose Export Format
            </Typography>
            <Grid container spacing={2}>
              {exportFormats.map((format) => {
                const Icon = format.icon;
                const isSelected = exportConfig.format === format.id;

                return (
                  <Grid item xs={12} sm={6} key={format.id}>
                    <ExportFormatCard
                      selected={isSelected}
                      onClick={() => handleConfigChange('format', format.id)}
                      elevation={isSelected ? 4 : 1}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: '12px',
                            bgcolor: alpha(format.color, 0.1),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Icon sx={{ fontSize: 32, color: format.color }} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {format.label}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {format.description}
                          </Typography>
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            {format.features.map((feature) => (
                              <Chip
                                key={feature}
                                label={feature}
                                size="small"
                                sx={{ fontSize: '0.7rem', height: 20 }}
                              />
                            ))}
                          </Stack>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 1 }}
                          >
                            {format.fileSize}
                          </Typography>
                        </Box>
                      </Box>
                    </ExportFormatCard>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        );

      case 1:
        return (
          <Box sx={{ py: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
              Configure Export Options
            </Typography>

            <Stack spacing={3}>
              {/* Date Range */}
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={exportConfig.dateRange}
                  onChange={(e) => handleConfigChange('dateRange', e.target.value)}
                  label="Date Range"
                >
                  {dateRanges.map((range) => (
                    <MenuItem key={range.value} value={range.value}>
                      {range.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {exportConfig.dateRange === 'custom' && (
                <Stack direction="row" spacing={2}>
                  <TextField
                    label="Start Date"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={exportConfig.customStartDate}
                    onChange={(e) => handleConfigChange('customStartDate', e.target.value)}
                  />
                  <TextField
                    label="End Date"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={exportConfig.customEndDate}
                    onChange={(e) => handleConfigChange('customEndDate', e.target.value)}
                  />
                </Stack>
              )}

              <Divider />

              {/* Report Template */}
              <Box>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                  Report Template
                </Typography>
                <Grid container spacing={2}>
                  {reportTemplates.map((template) => {
                    const Icon = template.icon;
                    const isSelected = exportConfig.reportTemplate === template.id;

                    return (
                      <Grid item xs={12} sm={6} key={template.id}>
                        <Paper
                          onClick={() => handleConfigChange('reportTemplate', template.id)}
                          sx={{
                            p: 2,
                            cursor: 'pointer',
                            border: `2px solid ${
                              isSelected ? 'primary.main' : 'transparent'
                            }`,
                            bgcolor: isSelected ? alpha('#1976d2', 0.05) : 'background.paper',
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              borderColor: 'primary.main',
                              transform: 'translateY(-2px)',
                            },
                          }}
                        >
                          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                            <Icon color={isSelected ? 'primary' : 'action'} />
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                {template.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {template.description}
                              </Typography>
                            </Box>
                          </Box>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>

              <Divider />

              {/* Included Sections */}
              <Box>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                  Include Sections
                </Typography>
                <FormGroup>
                  <Grid container>
                    {Object.keys(exportConfig.includedSections).map((section) => (
                      <Grid item xs={12} sm={6} key={section}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={exportConfig.includedSections[section]}
                              onChange={() => handleSectionToggle(section)}
                              color="primary"
                            />
                          }
                          label={
                            section.charAt(0).toUpperCase() +
                            section.slice(1).replace(/([A-Z])/g, ' $1')
                          }
                        />
                      </Grid>
                    ))}
                  </Grid>
                </FormGroup>
              </Box>

              <Divider />

              {/* Additional Options */}
              {exportConfig.format === 'pdf' && (
                <FormControl component="fieldset">
                  <FormLabel component="legend">Page Orientation</FormLabel>
                  <RadioGroup
                    row
                    value={exportConfig.pageOrientation}
                    onChange={(e) => handleConfigChange('pageOrientation', e.target.value)}
                  >
                    <FormControlLabel value="portrait" control={<Radio />} label="Portrait" />
                    <FormControlLabel value="landscape" control={<Radio />} label="Landscape" />
                  </RadioGroup>
                </FormControl>
              )}

              <FormControlLabel
                control={
                  <Checkbox
                    checked={exportConfig.includeCharts}
                    onChange={(e) => handleConfigChange('includeCharts', e.target.checked)}
                    color="primary"
                  />
                }
                label="Include Charts and Graphs"
              />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={exportConfig.includeComments}
                    onChange={(e) => handleConfigChange('includeComments', e.target.checked)}
                    color="primary"
                  />
                }
                label="Include Comments and Notes"
              />

              <Divider />

              {/* Email Options */}
              <Box>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={exportConfig.emailReport}
                      onChange={(e) => handleConfigChange('emailReport', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Email report after export"
                />
                {exportConfig.emailReport && (
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    placeholder="your@email.com"
                    value={exportConfig.emailAddress}
                    onChange={(e) => handleConfigChange('emailAddress', e.target.value)}
                    sx={{ mt: 1 }}
                    InputProps={{
                      startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />,
                    }}
                  />
                )}
              </Box>

              <Divider />

              {/* Schedule Export */}
              <Box>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={exportConfig.scheduleExport}
                      onChange={(e) => handleConfigChange('scheduleExport', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Schedule recurring export"
                />
                {exportConfig.scheduleExport && (
                  <FormControl fullWidth sx={{ mt: 1 }}>
                    <InputLabel>Frequency</InputLabel>
                    <Select
                      value={exportConfig.scheduleFrequency}
                      onChange={(e) => handleConfigChange('scheduleFrequency', e.target.value)}
                      label="Frequency"
                    >
                      {scheduleFrequencies.map((freq) => (
                        <MenuItem key={freq.value} value={freq.value}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <freq.icon fontSize="small" />
                            {freq.label}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              </Box>
            </Stack>
          </Box>
        );

      case 2:
        return (
          <Box sx={{ py: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
              Review Export Configuration
            </Typography>

            <Paper sx={{ p: 3, bgcolor: 'background.default' }}>
              <List>
                <ListItem>
                  <ListItemIcon>
                    {React.createElement(
                      exportFormats.find((f) => f.id === exportConfig.format)?.icon || GetApp
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary="Export Format"
                    secondary={
                      exportFormats.find((f) => f.id === exportConfig.format)?.label ||
                      exportConfig.format.toUpperCase()
                    }
                  />
                </ListItem>

                <Divider />

                <ListItem>
                  <ListItemIcon>
                    <DateRange />
                  </ListItemIcon>
                  <ListItemText
                    primary="Date Range"
                    secondary={
                      dateRanges.find((r) => r.value === exportConfig.dateRange)?.label ||
                      'Custom'
                    }
                  />
                </ListItem>

                <Divider />

                <ListItem>
                  <ListItemIcon>
                    <Category />
                  </ListItemIcon>
                  <ListItemText
                    primary="Report Template"
                    secondary={
                      reportTemplates.find((t) => t.id === exportConfig.reportTemplate)?.name ||
                      'Comprehensive'
                    }
                  />
                </ListItem>

                <Divider />

                <ListItem>
                  <ListItemIcon>
                    <Assessment />
                  </ListItemIcon>
                  <ListItemText
                    primary="Included Sections"
                    secondary={
                      Object.keys(exportConfig.includedSections)
                        .filter((key) => exportConfig.includedSections[key])
                        .length + ' sections selected'
                    }
                  />
                </ListItem>

                {exportConfig.emailReport && (
                  <>
                    <Divider />
                    <ListItem>
                      <ListItemIcon>
                        <Email />
                      </ListItemIcon>
                      <ListItemText
                        primary="Email Delivery"
                        secondary={exportConfig.emailAddress}
                      />
                    </ListItem>
                  </>
                )}

                {exportConfig.scheduleExport && (
                  <>
                    <Divider />
                    <ListItem>
                      <ListItemIcon>
                        <Schedule />
                      </ListItemIcon>
                      <ListItemText
                        primary="Scheduled Export"
                        secondary={`${exportConfig.scheduleFrequency} recurring export`}
                      />
                    </ListItem>
                  </>
                )}
              </List>

              <Alert severity="info" sx={{ mt: 2 }}>
                <AlertTitle>Ready to Export</AlertTitle>
                Your report will be generated with the selected configuration. This may take a few
                moments depending on the data size.
              </Alert>
            </Paper>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Export Button with Dropdown Menu */}
      <Tooltip title="Export Analytics Report">
        <StyledButton
          startIcon={<GetApp />}
          endIcon={<ExpandMore />}
          onClick={handleMenuClick}
          disabled={disabled || exporting}
        >
          {exporting ? 'Exporting...' : 'Export Report'}
        </StyledButton>
      </Tooltip>

      {/* Quick Export Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: '12px',
            minWidth: 250,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
            Quick Export
          </Typography>
        </Box>

        {exportFormats.map((format) => {
          const Icon = format.icon;
          return (
            <StyledMenuItem key={format.id} onClick={() => handleQuickExport(format.id)}>
              <ListItemIcon>
                <Icon sx={{ color: format.color }} />
              </ListItemIcon>
              <ListItemText
                primary={format.label}
                secondary={`${format.fileSize}`}
                secondaryTypographyProps={{ variant: 'caption' }}
              />
            </StyledMenuItem>
          );
        })}

        <Divider sx={{ my: 1 }} />

        <StyledMenuItem onClick={handleAdvancedExport}>
          <ListItemIcon>
            <Settings color="primary" />
          </ListItemIcon>
          <ListItemText primary="Advanced Export..." />
        </StyledMenuItem>
      </Menu>

      {/* Advanced Export Dialog */}
      <StyledDialog
        open={openDialog}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CloudDownload color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Advanced Export
            </Typography>
          </Box>
          <IconButton onClick={handleDialogClose} size="small">
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {exporting && (
            <Box sx={{ mb: 2 }}>
              <LinearProgress />
              <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 1 }}>
                Generating your report... Please wait.
              </Typography>
            </Box>
          )}

          {renderStepContent(activeStep)}
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={handleDialogClose} disabled={exporting}>
            Cancel
          </Button>
          {activeStep > 0 && (
            <Button onClick={handleBack} disabled={exporting}>
              Back
            </Button>
          )}
          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={exporting}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={() => performExport()}
              disabled={exporting}
              startIcon={exporting ? <CircularProgress size={20} /> : <SaveAlt />}
            >
              {exporting ? 'Exporting...' : 'Export Now'}
            </Button>
          )}
        </DialogActions>
      </StyledDialog>

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ExportButton;