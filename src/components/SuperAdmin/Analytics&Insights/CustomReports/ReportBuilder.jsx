import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Stack,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
  Stepper,
  Step,
  StepLabel,
  Divider,
  IconButton,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Preview,
  Schedule,
  FileDownload,
  Refresh,
  ContentCopy,
  ExpandMore,
  DragIndicator,
  Visibility,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  ShowChart,
  TableChart,
  Assessment,
  Filter,
  DateRange,
  Group,
  Business,
  Code,
  Settings,
  PlayArrow,
  Star,
  StarBorder,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ==================== CONSTANTS ====================

const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  chart: {
    blue: '#6366f1',
    purple: '#8b5cf6',
    green: '#10b981',
    orange: '#f59e0b',
    red: '#ef4444',
    cyan: '#06b6d4',
    pink: '#ec4899',
    yellow: '#eab308',
  },
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    tertiary: 'rgba(255, 255, 255, 0.5)',
  },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  card: 'linear-gradient(135deg, rgba(102, 102, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
};

const RADIUS = {
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '20px',
  xl: '24px',
};

// ==================== MOCK DATA ====================

const REPORT_TEMPLATES = [
  {
    id: 1,
    name: 'Interview Performance Dashboard',
    description: 'Comprehensive analysis of interview metrics, success rates, and AI performance',
    category: 'Interview Analytics',
    popularity: 95,
    lastUsed: '2 hours ago',
    dataSources: ['Interviews', 'Candidates', 'AI Scores'],
    visualizations: ['Line Chart', 'Bar Chart', 'KPI Cards'],
    isFavorite: true,
  },
  {
    id: 2,
    name: 'Hiring Trends Report',
    description: 'Monthly hiring patterns, seasonal trends, and workforce growth analysis',
    category: 'Company Analytics',
    popularity: 88,
    lastUsed: '1 day ago',
    dataSources: ['Job Postings', 'Applications', 'Hires'],
    visualizations: ['Area Chart', 'Stacked Bar', 'Pie Chart'],
    isFavorite: true,
  },
  {
    id: 3,
    name: 'Skill Demand Analysis',
    description: 'In-demand skills, growth trends, and salary insights across industries',
    category: 'Skill Trends',
    popularity: 92,
    lastUsed: '3 hours ago',
    dataSources: ['Skills', 'Job Postings', 'Salaries'],
    visualizations: ['Scatter Plot', 'Heatmap', 'Table'],
    isFavorite: false,
  },
  {
    id: 4,
    name: 'Candidate Engagement Report',
    description: 'Track candidate satisfaction, response times, and completion rates',
    category: 'Engagement',
    popularity: 85,
    lastUsed: '5 days ago',
    dataSources: ['Candidates', 'Communications', 'Feedback'],
    visualizations: ['Gauge Chart', 'Line Chart', 'KPI Cards'],
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Skill Gap Assessment',
    description: 'Identify critical skill shortages and training recommendations',
    category: 'Skill Trends',
    popularity: 89,
    lastUsed: '1 day ago',
    dataSources: ['Skills', 'Demand', 'Supply'],
    visualizations: ['Gap Chart', 'Radar Chart', 'Table'],
    isFavorite: true,
  },
  {
    id: 6,
    name: 'Regional Performance Overview',
    description: 'Compare hiring metrics, salary data, and trends across regions',
    category: 'Regional',
    popularity: 78,
    lastUsed: '1 week ago',
    dataSources: ['Locations', 'Job Postings', 'Salaries'],
    visualizations: ['Map', 'Bar Chart', 'Comparison Table'],
    isFavorite: false,
  },
];

const DATA_SOURCES = [
  {
    category: 'Interview Data',
    sources: [
      { name: 'Interview Records', fields: 12, records: 234567 },
      { name: 'AI Performance Scores', fields: 8, records: 234567 },
      { name: 'Interview Feedback', fields: 6, records: 189234 },
      { name: 'Video Recordings', fields: 5, records: 178923 },
    ],
  },
  {
    category: 'Company Data',
    sources: [
      { name: 'Job Postings', fields: 15, records: 145678 },
      { name: 'Company Profiles', fields: 10, records: 2847 },
      { name: 'Applications', fields: 12, records: 567890 },
      { name: 'Hiring Activity', fields: 9, records: 123456 },
    ],
  },
  {
    category: 'Candidate Data',
    sources: [
      { name: 'Candidate Profiles', fields: 18, records: 456789 },
      { name: 'Skills & Certifications', fields: 8, records: 456789 },
      { name: 'Work History', fields: 7, records: 389234 },
      { name: 'Education', fields: 6, records: 423567 },
    ],
  },
  {
    category: 'Skill Analytics',
    sources: [
      { name: 'Skill Demand Metrics', fields: 10, records: 2847 },
      { name: 'Salary Data', fields: 8, records: 189234 },
      { name: 'Industry Trends', fields: 12, records: 24 },
      { name: 'Certifications', fields: 7, records: 3456 },
    ],
  },
];

const VISUALIZATION_TYPES = [
  {
    category: 'Charts',
    types: [
      { name: 'Bar Chart', icon: BarChartIcon, complexity: 'Simple', bestFor: 'Comparisons' },
      { name: 'Line Chart', icon: ShowChart, complexity: 'Simple', bestFor: 'Trends over time' },
      { name: 'Pie Chart', icon: PieChartIcon, complexity: 'Simple', bestFor: 'Proportions' },
      { name: 'Area Chart', icon: ShowChart, complexity: 'Medium', bestFor: 'Volume trends' },
      { name: 'Scatter Plot', icon: ShowChart, complexity: 'Medium', bestFor: 'Correlations' },
      { name: 'Heatmap', icon: TableChart, complexity: 'Complex', bestFor: 'Multi-dimensional data' },
    ],
  },
  {
    category: 'Tables & Lists',
    types: [
      { name: 'Data Table', icon: TableChart, complexity: 'Simple', bestFor: 'Detailed records' },
      { name: 'Pivot Table', icon: TableChart, complexity: 'Complex', bestFor: 'Aggregated analysis' },
      { name: 'Comparison Table', icon: TableChart, complexity: 'Medium', bestFor: 'Side-by-side data' },
    ],
  },
  {
    category: 'Metrics',
    types: [
      { name: 'KPI Cards', icon: Assessment, complexity: 'Simple', bestFor: 'Key metrics' },
      { name: 'Gauge Chart', icon: Assessment, complexity: 'Simple', bestFor: 'Performance scores' },
      { name: 'Progress Indicators', icon: Assessment, complexity: 'Simple', bestFor: 'Goal tracking' },
    ],
  },
];

const FILTER_OPTIONS = [
  {
    name: 'Date Range',
    type: 'dateRange',
    options: ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Custom Range'],
  },
  {
    name: 'Interview Status',
    type: 'multiSelect',
    options: ['Completed', 'In Progress', 'Scheduled', 'Cancelled'],
  },
  {
    name: 'Company Size',
    type: 'multiSelect',
    options: ['1-50', '51-200', '201-1000', '1000+'],
  },
  {
    name: 'Industry',
    type: 'multiSelect',
    options: ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Manufacturing', 'Education'],
  },
  {
    name: 'Location',
    type: 'multiSelect',
    options: ['North America', 'Europe', 'Asia Pacific', 'Latin America'],
  },
  {
    name: 'Experience Level',
    type: 'multiSelect',
    options: ['Entry Level', 'Junior', 'Mid-Level', 'Senior', 'Lead'],
  },
];

const SAVED_REPORTS = [
  {
    id: 1,
    name: 'Q4 Interview Analytics',
    owner: 'John Doe',
    lastModified: '2 hours ago',
    schedule: 'Weekly',
    recipients: 5,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Monthly Hiring Dashboard',
    owner: 'Jane Smith',
    lastModified: '1 day ago',
    schedule: 'Monthly',
    recipients: 12,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Tech Skills Gap Report',
    owner: 'Mike Johnson',
    lastModified: '3 days ago',
    schedule: 'Bi-weekly',
    recipients: 8,
    status: 'Active',
  },
  {
    id: 4,
    name: 'Regional Performance Analysis',
    owner: 'Sarah Williams',
    lastModified: '1 week ago',
    schedule: 'None',
    recipients: 3,
    status: 'Draft',
  },
];

const SAMPLE_PREVIEW_DATA = [
  { month: 'Jan', interviews: 234, successRate: 68 },
  { month: 'Feb', interviews: 267, successRate: 72 },
  { month: 'Mar', interviews: 298, successRate: 75 },
  { month: 'Apr', interviews: 312, successRate: 78 },
  { month: 'May', interviews: 345, successRate: 81 },
  { month: 'Jun', interviews: 378, successRate: 83 },
];

// ==================== STYLED COMPONENTS ====================

const ChartCard = ({ children }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      p: 3,
      height: '100%',
    }}
  >
    {children}
  </Card>
);

// ==================== MAIN COMPONENT ====================

const ReportBuilder = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [reportName, setReportName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedDataSources, setSelectedDataSources] = useState([]);
  const [selectedVisualizations, setSelectedVisualizations] = useState([]);

  const steps = ['Choose Template', 'Select Data', 'Add Visualizations', 'Configure Filters', 'Preview & Save'];

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSaveReport = () => {
    console.log('Saving report...');
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const toggleFavorite = (templateId) => {
    console.log('Toggle favorite:', templateId);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            📊 Report Builder
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Create custom reports with flexible data sources, visualizations, and filters
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            sx={{
              borderColor: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              '&:hover': {
                borderColor: 'rgba(102, 102, 255, 0.5)',
                background: 'rgba(102, 102, 255, 0.1)',
              },
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            sx={{
              background: GRADIENTS.primary,
              '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
            }}
          >
            New Report
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        {/* Left Panel - Saved Reports */}
        <Grid item xs={12} lg={3}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
              📁 Saved Reports
            </Typography>
            <Stack spacing={1.5}>
              {SAVED_REPORTS.map((report) => (
                <Card
                  key={report.id}
                  sx={{
                    background: 'rgba(102, 102, 255, 0.05)',
                    border: '1px solid rgba(102, 102, 255, 0.2)',
                    borderRadius: RADIUS.sm,
                    p: 1.5,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.1)',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 0.5 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                      {report.name}
                    </Typography>
                    <Chip
                      label={report.status}
                      size="small"
                      sx={{
                        background: report.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                        color: report.status === 'Active' ? COLORS.success : COLORS.warning,
                        fontSize: '0.65rem',
                        height: 18,
                      }}
                    />
                  </Stack>
                  <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    by {report.owner}
                  </Typography>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                      {report.lastModified}
                    </Typography>
                    <Stack direction="row" spacing={0.5}>
                      <IconButton size="small" sx={{ color: COLORS.primary }}>
                        <Edit sx={{ fontSize: 14 }} />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.secondary }}>
                        <Delete sx={{ fontSize: 14 }} />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        {/* Main Content Area */}
        <Grid item xs={12} lg={9}>
          <ChartCard>
            {/* Stepper */}
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-label': {
                        color: COLORS.text.secondary,
                        '&.Mui-active': { color: COLORS.primary },
                        '&.Mui-completed': { color: COLORS.success },
                      },
                      '& .MuiStepIcon-root': {
                        color: 'rgba(255, 255, 255, 0.3)',
                        '&.Mui-active': { color: COLORS.primary },
                        '&.Mui-completed': { color: COLORS.success },
                      },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Step Content */}
            <Box sx={{ minHeight: 500 }}>
              {/* STEP 1: Choose Template */}
              {activeStep === 0 && (
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    Choose a Template or Start from Scratch
                  </Typography>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 3 }}>
                    Select a pre-built template or create a custom report from scratch
                  </Typography>

                  <Grid container spacing={2}>
                    {REPORT_TEMPLATES.map((template) => (
                      <Grid item xs={12} md={6} key={template.id}>
                        <Card
                          onClick={() => handleTemplateSelect(template)}
                          sx={{
                            background:
                              selectedTemplate?.id === template.id
                                ? 'rgba(102, 102, 255, 0.15)'
                                : 'rgba(102, 102, 255, 0.05)',
                            border:
                              selectedTemplate?.id === template.id
                                ? '2px solid rgba(102, 102, 255, 0.5)'
                                : '1px solid rgba(102, 102, 255, 0.2)',
                            borderRadius: RADIUS.md,
                            p: 2.5,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              background: 'rgba(102, 102, 255, 0.1)',
                              transform: 'translateY(-4px)',
                            },
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                                {template.name}
                              </Typography>
                              <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                                {template.description}
                              </Typography>
                            </Box>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(template.id);
                              }}
                              sx={{ color: template.isFavorite ? COLORS.warning : COLORS.text.tertiary }}
                            >
                              {template.isFavorite ? <Star sx={{ fontSize: 20 }} /> : <StarBorder sx={{ fontSize: 20 }} />}
                            </IconButton>
                          </Stack>

                          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                            <Chip
                              label={template.category}
                              size="small"
                              sx={{
                                background: 'rgba(102, 102, 255, 0.2)',
                                color: COLORS.primary,
                                fontSize: '0.7rem',
                              }}
                            />
                            <Chip
                              label={`${template.popularity}% popularity`}
                              size="small"
                              sx={{
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: COLORS.success,
                                fontSize: '0.7rem',
                              }}
                            />
                          </Stack>

                          <Divider sx={{ my: 1.5, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                          <Stack spacing={1}>
                            <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                              Data Sources: {template.dataSources.join(', ')}
                            </Typography>
                            <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                              Visualizations: {template.visualizations.join(', ')}
                            </Typography>
                            <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.secondary }}>
                              Last used: {template.lastUsed}
                            </Typography>
                          </Stack>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}

              {/* STEP 2: Select Data Sources */}
              {activeStep === 1 && (
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    Select Data Sources
                  </Typography>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 3 }}>
                    Choose the data sources you want to include in your report
                  </Typography>

                  {DATA_SOURCES.map((category, index) => (
                    <Accordion
                      key={index}
                      sx={{
                        background: 'rgba(102, 102, 255, 0.05)',
                        border: '1px solid rgba(102, 102, 255, 0.2)',
                        borderRadius: RADIUS.sm,
                        mb: 2,
                        '&:before': { display: 'none' },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMore sx={{ color: '#fff' }} />}
                        sx={{
                          '& .MuiAccordionSummary-content': { my: 1.5 },
                        }}
                      >
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{category.category}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Stack spacing={1.5}>
                          {category.sources.map((source, idx) => (
                            <FormControlLabel
                              key={idx}
                              control={
                                <Checkbox
                                  sx={{
                                    color: COLORS.text.secondary,
                                    '&.Mui-checked': { color: COLORS.primary },
                                  }}
                                />
                              }
                              label={
                                <Stack direction="row" justifyContent="space-between" sx={{ width: '100%' }}>
                                  <Box>
                                    <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                      {source.name}
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                                      {source.fields} fields • {source.records.toLocaleString()} records
                                    </Typography>
                                  </Box>
                                </Stack>
                              }
                              sx={{ width: '100%', m: 0 }}
                            />
                          ))}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              )}

              {/* STEP 3: Add Visualizations */}
              {activeStep === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    Add Visualizations
                  </Typography>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 3 }}>
                    Choose how you want to visualize your data
                  </Typography>

                  {VISUALIZATION_TYPES.map((category, index) => (
                    <Box key={index} sx={{ mb: 3 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>{category.category}</Typography>
                      <Grid container spacing={2}>
                        {category.types.map((type, idx) => (
                          <Grid item xs={12} sm={6} md={4} key={idx}>
                            <Card
                              sx={{
                                background: 'rgba(102, 102, 255, 0.05)',
                                border: '1px solid rgba(102, 102, 255, 0.2)',
                                borderRadius: RADIUS.md,
                                p: 2,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  background: 'rgba(102, 102, 255, 0.1)',
                                  transform: 'translateY(-4px)',
                                },
                              }}
                            >
                              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                                <Box
                                  sx={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: RADIUS.sm,
                                    background: GRADIENTS.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <type.icon sx={{ fontSize: 24, color: '#fff' }} />
                                </Box>
                                <Box>
                                  <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                    {type.name}
                                  </Typography>
                                  <Chip
                                    label={type.complexity}
                                    size="small"
                                    sx={{
                                      background:
                                        type.complexity === 'Simple'
                                          ? 'rgba(16, 185, 129, 0.1)'
                                          : type.complexity === 'Medium'
                                          ? 'rgba(245, 158, 11, 0.1)'
                                          : 'rgba(239, 68, 68, 0.1)',
                                      color:
                                        type.complexity === 'Simple'
                                          ? COLORS.success
                                          : type.complexity === 'Medium'
                                          ? COLORS.warning
                                          : COLORS.error,
                                      fontSize: '0.65rem',
                                      height: 18,
                                      mt: 0.5,
                                    }}
                                  />
                                </Box>
                              </Stack>
                              <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                                Best for: {type.bestFor}
                              </Typography>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  ))}
                </Box>
              )}

              {/* STEP 4: Configure Filters */}
              {activeStep === 3 && (
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    Configure Filters
                  </Typography>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 3 }}>
                    Add filters to refine your report data
                  </Typography>

                  <Grid container spacing={3}>
                    {FILTER_OPTIONS.map((filter, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <FormControl fullWidth>
                          <InputLabel
                            sx={{
                              color: COLORS.text.secondary,
                              '&.Mui-focused': { color: COLORS.primary },
                            }}
                          >
                            {filter.name}
                          </InputLabel>
                          <Select
                            multiple={filter.type === 'multiSelect'}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'rgba(102, 102, 255, 0.5)',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: COLORS.primary,
                              },
                              '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                            }}
                          >
                            {filter.options.map((option, idx) => (
                              <MenuItem key={idx} value={option}>
                                {option}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                    ))}
                  </Grid>

                  <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                  <Box>
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>Advanced Filters</Typography>
                    <Stack spacing={2}>
                      <TextField
                        fullWidth
                        label="Custom SQL Query"
                        multiline
                        rows={4}
                        placeholder="SELECT * FROM interviews WHERE..."
                        sx={{
                          '& .MuiInputLabel-root': {
                            color: COLORS.text.secondary,
                            '&.Mui-focused': { color: COLORS.primary },
                          },
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                            '&:hover fieldset': { borderColor: 'rgba(102, 102, 255, 0.5)' },
                            '&.Mui-focused fieldset': { borderColor: COLORS.primary },
                          },
                        }}
                      />
                    </Stack>
                  </Box>
                </Box>
              )}

              {/* STEP 5: Preview & Save */}
              {activeStep === 4 && (
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    Preview & Save Report
                  </Typography>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 3 }}>
                    Review your report configuration and save
                  </Typography>

                  <Grid container spacing={3} sx={{ mb: 3 }}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Report Name"
                        value={reportName}
                        onChange={(e) => setReportName(e.target.value)}
                        placeholder="Enter report name..."
                        sx={{
                          '& .MuiInputLabel-root': {
                            color: COLORS.text.secondary,
                            '&.Mui-focused': { color: COLORS.primary },
                          },
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                            '&:hover fieldset': { borderColor: 'rgba(102, 102, 255, 0.5)' },
                            '&.Mui-focused fieldset': { borderColor: COLORS.primary },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel
                          sx={{
                            color: COLORS.text.secondary,
                            '&.Mui-focused': { color: COLORS.primary },
                          }}
                        >
                          Export Format
                        </InputLabel>
                        <Select
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'rgba(102, 102, 255, 0.5)',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: COLORS.primary,
                            },
                            '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                          }}
                        >
                          <MenuItem value="pdf">PDF</MenuItem>
                          <MenuItem value="excel">Excel</MenuItem>
                          <MenuItem value="csv">CSV</MenuItem>
                          <MenuItem value="json">JSON</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>

                  {/* Preview Chart */}
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 3,
                      mb: 3,
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>Preview</Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={SAMPLE_PREVIEW_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="month" stroke={COLORS.text.secondary} />
                        <YAxis stroke={COLORS.text.secondary} />
                        <RechartsTooltip
                          contentStyle={{
                            background: 'rgba(17, 25, 40, 0.95)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: RADIUS.sm,
                          }}
                        />
                        <Legend />
                        <Bar dataKey="interviews" fill={COLORS.chart.blue} radius={[8, 8, 0, 0]} />
                        <Bar dataKey="successRate" fill={COLORS.chart.green} radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>

                  {/* Schedule Options */}
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 3,
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>Schedule & Sharing</Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                          <InputLabel
                            sx={{
                              color: COLORS.text.secondary,
                              '&.Mui-focused': { color: COLORS.primary },
                            }}
                          >
                            Schedule
                          </InputLabel>
                          <Select
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'rgba(102, 102, 255, 0.5)',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: COLORS.primary,
                              },
                              '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                            }}
                          >
                            <MenuItem value="none">None</MenuItem>
                            <MenuItem value="daily">Daily</MenuItem>
                            <MenuItem value="weekly">Weekly</MenuItem>
                            <MenuItem value="monthly">Monthly</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={8}>
                        <TextField
                          fullWidth
                          label="Recipients (comma separated emails)"
                          placeholder="email1@example.com, email2@example.com"
                          sx={{
                            '& .MuiInputLabel-root': {
                              color: COLORS.text.secondary,
                              '&.Mui-focused': { color: COLORS.primary },
                            },
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                              '&:hover fieldset': { borderColor: 'rgba(102, 102, 255, 0.5)' },
                              '&.Mui-focused fieldset': { borderColor: COLORS.primary },
                            },
                          }}
                        />
                      </Grid>
                    </Grid>
                  </Card>
                </Box>
              )}
            </Box>

            {/* Navigation Buttons */}
            <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <Stack direction="row" justifyContent="space-between">
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                  '&:hover': {
                    borderColor: 'rgba(102, 102, 255, 0.5)',
                    background: 'rgba(102, 102, 255, 0.1)',
                  },
                }}
              >
                Back
              </Button>
              <Stack direction="row" spacing={2}>
                {activeStep === steps.length - 1 ? (
                  <>
                    <Button
                      variant="outlined"
                      startIcon={<Preview />}
                      sx={{
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        color: '#fff',
                        '&:hover': {
                          borderColor: 'rgba(102, 102, 255, 0.5)',
                          background: 'rgba(102, 102, 255, 0.1)',
                        },
                      }}
                    >
                      Preview
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<Save />}
                      onClick={handleSaveReport}
                      sx={{
                        background: GRADIENTS.success,
                        '&:hover': { background: GRADIENTS.success, opacity: 0.9 },
                      }}
                    >
                      Save Report
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      background: GRADIENTS.primary,
                      '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                    }}
                  >
                    Next
                  </Button>
                )}
              </Stack>
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportBuilder;