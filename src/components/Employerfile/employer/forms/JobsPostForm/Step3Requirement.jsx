// ================================================================
// STEP 3: REQUIREMENTS & SCREENING - JOB POST FORM
// Application requirements and screening process
// Features: Screening questions, Documents, Tests, Interview rounds
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Stack,
  Grid,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Divider,
  Alert,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Button,
  Switch,
  FormControlLabel,
  RadioGroup,
  Radio,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Quiz as QuestionIcon,
  Description as DocumentIcon,
  Assessment as TestIcon,
  VideoCall as InterviewIcon,
  Timeline as ProcessIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Close as CloseIcon,
  ExpandMore as ExpandIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  Language as LanguageIcon,
  AttachFile as AttachIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  EmojiEvents as ResultIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';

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
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Styled Components
const SectionCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    transition: 'all 0.2s ease',
    '&:hover': {
      boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.2)}`,
    },
  },
}));

// Mock Data
const questionTypes = ['Short Answer', 'Long Answer', 'Yes/No', 'Multiple Choice'];

const documentTypes = [
  { label: 'Resume/CV', required: true, icon: <DocumentIcon /> },
  { label: 'Cover Letter', required: false, icon: <DocumentIcon /> },
  { label: 'Portfolio', required: false, icon: <AttachIcon /> },
  { label: 'Certifications', required: false, icon: <DocumentIcon /> },
  { label: 'References', required: false, icon: <DocumentIcon /> },
  { label: 'Work Samples', required: false, icon: <AttachIcon /> },
];

const testTypes = [
  'Coding Challenge',
  'Technical Assessment',
  'Aptitude Test',
  'Personality Test',
  'Case Study',
  'Design Challenge',
];

const interviewRounds = [
  { name: 'HR Screening', duration: 30, type: 'phone' },
  { name: 'Technical Round 1', duration: 60, type: 'video' },
  { name: 'Technical Round 2', duration: 60, type: 'video' },
  { name: 'Managerial Round', duration: 45, type: 'video' },
  { name: 'Final Round', duration: 30, type: 'in-person' },
];

const Step3Requirements = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    screeningQuestions: formData.screeningQuestions || [],
    requiredDocuments: formData.requiredDocuments || ['Resume/CV'],
    assessmentTests: formData.assessmentTests || [],
    interviewProcess: formData.interviewProcess || [],
    hiringTimeline: formData.hiringTimeline || '',
    selectionCriteria: formData.selectionCriteria || '',
    backgroundCheck: formData.backgroundCheck || false,
    drugTest: formData.drugTest || false,
    workAuthorization: formData.workAuthorization || true,
    securityClearance: formData.securityClearance || false,
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const handleAddQuestion = () => {
    const newQuestion = {
      id: Date.now(),
      question: '',
      type: 'Short Answer',
      required: true,
      options: [],
    };
    handleChange('screeningQuestions', [...localData.screeningQuestions, newQuestion]);
  };

  const handleUpdateQuestion = (questionId, field, value) => {
    const updatedQuestions = localData.screeningQuestions.map(q =>
      q.id === questionId ? { ...q, [field]: value } : q
    );
    handleChange('screeningQuestions', updatedQuestions);
  };

  const handleDeleteQuestion = (questionId) => {
    const updatedQuestions = localData.screeningQuestions.filter(q => q.id !== questionId);
    handleChange('screeningQuestions', updatedQuestions);
  };

  const handleDocumentToggle = (docLabel) => {
    const docs = localData.requiredDocuments || [];
    if (docs.includes(docLabel)) {
      handleChange('requiredDocuments', docs.filter(d => d !== docLabel));
    } else {
      handleChange('requiredDocuments', [...docs, docLabel]);
    }
  };

  const handleAddTest = () => {
    const newTest = {
      id: Date.now(),
      name: '',
      type: '',
      duration: 60,
      passingScore: 70,
    };
    handleChange('assessmentTests', [...localData.assessmentTests, newTest]);
  };

  const handleUpdateTest = (testId, field, value) => {
    const updatedTests = localData.assessmentTests.map(t =>
      t.id === testId ? { ...t, [field]: value } : t
    );
    handleChange('assessmentTests', updatedTests);
  };

  const handleDeleteTest = (testId) => {
    const updatedTests = localData.assessmentTests.filter(t => t.id !== testId);
    handleChange('assessmentTests', updatedTests);
  };

  const handleAddRound = () => {
    const newRound = {
      id: Date.now(),
      name: '',
      duration: 30,
      type: 'video',
      description: '',
    };
    handleChange('interviewProcess', [...localData.interviewProcess, newRound]);
  };

  const handleUpdateRound = (roundId, field, value) => {
    const updatedRounds = localData.interviewProcess.map(r =>
      r.id === roundId ? { ...r, [field]: value } : r
    );
    handleChange('interviewProcess', updatedRounds);
  };

  const handleDeleteRound = (roundId) => {
    const updatedRounds = localData.interviewProcess.filter(r => r.id !== roundId);
    handleChange('interviewProcess', updatedRounds);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 3 of 4: Requirements & Screening
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Set up screening questions and application requirements
          </Typography>
        </Alert>

        {/* Screening Questions Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <QuestionIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Screening Questions
                </Typography>
              </Stack>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={handleAddQuestion}
              >
                Add Question
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            {localData.screeningQuestions.length === 0 ? (
              <Alert severity="info" icon={<InfoIcon />}>
                No screening questions added yet. Click "Add Question" to create custom questions for applicants.
              </Alert>
            ) : (
              <Stack spacing={2}>
                {localData.screeningQuestions.map((question, index) => (
                  <Accordion key={question.id} defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandIcon />}>
                      <Stack direction="row" alignItems="center" spacing={2} sx={{ width: '100%', pr: 2 }}>
                        <Chip label={`Q${index + 1}`} color="primary" size="small" />
                        <Typography variant="body2" fontWeight={600} sx={{ flex: 1 }}>
                          {question.question || 'Untitled Question'}
                        </Typography>
                        <Chip label={question.type} size="small" variant="outlined" />
                        {question.required && (
                          <Chip label="Required" size="small" color="error" />
                        )}
                      </Stack>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <StyledTextField
                            fullWidth
                            required
                            label="Question"
                            placeholder="Enter your screening question"
                            value={question.question}
                            onChange={(e) => handleUpdateQuestion(question.id, 'question', e.target.value)}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth>
                            <InputLabel>Question Type</InputLabel>
                            <Select
                              value={question.type}
                              onChange={(e) => handleUpdateQuestion(question.id, 'type', e.target.value)}
                              label="Question Type"
                              sx={{ borderRadius: 3 }}
                            >
                              {questionTypes.map((type) => (
                                <MenuItem key={type} value={type}>
                                  {type}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <FormControlLabel
                            control={
                              <Switch
                                checked={question.required}
                                onChange={(e) => handleUpdateQuestion(question.id, 'required', e.target.checked)}
                              />
                            }
                            label="Required Question"
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Button
                            size="small"
                            color="error"
                            startIcon={<CloseIcon />}
                            onClick={() => handleDeleteQuestion(question.id)}
                          >
                            Delete Question
                          </Button>
                        </Grid>
                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            )}
            <FormHelperText sx={{ mt: 2 }}>
              Add custom questions to screen candidates before reviewing their full application
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Required Documents Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <DocumentIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Required Documents
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              {documentTypes.map((doc, index) => {
                const isSelected = localData.requiredDocuments?.includes(doc.label);
                const isRequired = doc.label === 'Resume/CV'; // Resume is always required
                return (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Paper
                      onClick={() => !isRequired && handleDocumentToggle(doc.label)}
                      sx={{
                        p: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        cursor: isRequired ? 'default' : 'pointer',
                        border: `2px solid ${isSelected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
                        bgcolor: isSelected ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                        borderRadius: 3,
                        transition: 'all 0.2s',
                        opacity: isRequired ? 1 : 1,
                        '&:hover': !isRequired ? {
                          borderColor: theme.palette.primary.main,
                          transform: 'translateY(-2px)',
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
                        } : {},
                      }}
                    >
                      <Box sx={{ color: isSelected ? 'primary.main' : 'action.active' }}>
                        {doc.icon}
                      </Box>
                      <Typography variant="body2" fontWeight={600} sx={{ flex: 1 }}>
                        {doc.label}
                      </Typography>
                      {isSelected && <CheckIcon color="primary" fontSize="small" />}
                      {isRequired && (
                        <Chip label="Required" size="small" color="error" sx={{ height: 20 }} />
                      )}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
            <FormHelperText sx={{ mt: 2 }}>
              Select which documents candidates must submit with their application
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Assessment Tests Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <TestIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Assessment Tests
                </Typography>
              </Stack>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={handleAddTest}
              >
                Add Test
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            {localData.assessmentTests.length === 0 ? (
              <Alert severity="info" icon={<InfoIcon />}>
                No assessment tests configured. Add tests to evaluate candidates' skills.
              </Alert>
            ) : (
              <Stack spacing={3}>
                {localData.assessmentTests.map((test, index) => (
                  <Paper key={test.id} sx={{ p: 3, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        Test {index + 1}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteTest(test.id)}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          required
                          label="Test Name"
                          placeholder="e.g., React Coding Challenge"
                          value={test.name}
                          onChange={(e) => handleUpdateTest(test.id, 'name', e.target.value)}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth required>
                          <InputLabel>Test Type</InputLabel>
                          <Select
                            value={test.type}
                            onChange={(e) => handleUpdateTest(test.id, 'type', e.target.value)}
                            label="Test Type"
                            sx={{ borderRadius: 3 }}
                          >
                            {testTypes.map((type) => (
                              <MenuItem key={type} value={type}>
                                {type}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          type="number"
                          label="Duration (minutes)"
                          value={test.duration}
                          onChange={(e) => handleUpdateTest(test.id, 'duration', parseInt(e.target.value))}
                          InputProps={{ inputProps: { min: 15, max: 240 } }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          type="number"
                          label="Passing Score (%)"
                          value={test.passingScore}
                          onChange={(e) => handleUpdateTest(test.id, 'passingScore', parseInt(e.target.value))}
                          InputProps={{ inputProps: { min: 0, max: 100 } }}
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
            <FormHelperText sx={{ mt: 2 }}>
              Configure technical or skill-based assessments for candidates
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Interview Process Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <InterviewIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Interview Process
                </Typography>
              </Stack>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={handleAddRound}
              >
                Add Round
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            {localData.interviewProcess.length === 0 ? (
              <Alert severity="info" icon={<InfoIcon />}>
                No interview rounds added. Define your interview process stages.
              </Alert>
            ) : (
              <Stack spacing={2}>
                {localData.interviewProcess.map((round, index) => (
                  <Paper key={round.id} sx={{ p: 2.5, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                    <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                      <Chip label={`Round ${index + 1}`} color="primary" />
                      <Typography variant="subtitle2" fontWeight={700} sx={{ flex: 1 }}>
                        {round.name || 'Untitled Round'}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteRound(round.id)}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          required
                          label="Round Name"
                          placeholder="e.g., Technical Interview"
                          value={round.name}
                          onChange={(e) => handleUpdateRound(round.id, 'name', e.target.value)}
                        />
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <FormControl fullWidth>
                          <InputLabel>Type</InputLabel>
                          <Select
                            value={round.type}
                            onChange={(e) => handleUpdateRound(round.id, 'type', e.target.value)}
                            label="Type"
                            sx={{ borderRadius: 3 }}
                          >
                            <MenuItem value="phone">Phone</MenuItem>
                            <MenuItem value="video">Video Call</MenuItem>
                            <MenuItem value="in-person">In-Person</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={3}>
                        <StyledTextField
                          fullWidth
                          type="number"
                          label="Duration (min)"
                          value={round.duration}
                          onChange={(e) => handleUpdateRound(round.id, 'duration', parseInt(e.target.value))}
                          InputProps={{ inputProps: { min: 15, max: 120 } }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <StyledTextField
                          fullWidth
                          multiline
                          rows={2}
                          label="Description (Optional)"
                          placeholder="Describe what this round focuses on..."
                          value={round.description}
                          onChange={(e) => handleUpdateRound(round.id, 'description', e.target.value)}
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
            <FormHelperText sx={{ mt: 2 }}>
              Define your interview stages and process
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Additional Requirements Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <SecurityIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Additional Requirements
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  label="Hiring Timeline"
                  placeholder="e.g., Position to be filled within 30 days"
                  value={localData.hiringTimeline}
                  onChange={(e) => handleChange('hiringTimeline', e.target.value)}
                  helperText="Expected timeline for the hiring process"
                />
              </Grid>
              
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Selection Criteria"
                  placeholder="Describe how candidates will be evaluated and selected..."
                  value={localData.selectionCriteria}
                  onChange={(e) => handleChange('selectionCriteria', e.target.value)}
                  helperText="Explain your selection process and decision criteria"
                />
              </Grid>

              <Grid item xs={12}>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle2" fontWeight={600} gutterBottom sx={{ mt: 2 }}>
                  Compliance & Verification
                </Typography>
                <Stack spacing={1.5}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localData.workAuthorization}
                        onChange={(e) => handleChange('workAuthorization', e.target.checked)}
                      />
                    }
                    label="Work authorization required"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localData.backgroundCheck}
                        onChange={(e) => handleChange('backgroundCheck', e.target.checked)}
                      />
                    }
                    label="Background check required"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localData.drugTest}
                        onChange={(e) => handleChange('drugTest', e.target.checked)}
                      />
                    }
                    label="Drug test required"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={localData.securityClearance}
                        onChange={(e) => handleChange('securityClearance', e.target.checked)}
                      />
                    }
                    label="Security clearance required"
                  />
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Requirements Summary
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              • Screening Questions: {localData.screeningQuestions.length} questions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Required Documents: {localData.requiredDocuments?.length || 0} documents
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Assessment Tests: {localData.assessmentTests.length} tests
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Interview Rounds: {localData.interviewProcess.length} rounds
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Additional Checks: {[
                localData.workAuthorization && 'Work Auth',
                localData.backgroundCheck && 'Background',
                localData.drugTest && 'Drug Test',
                localData.securityClearance && 'Security',
              ].filter(Boolean).join(', ') || 'None'}
            </Typography>
          </Stack>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step3Requirements;