/**
 * ============================================================
 * 📚 QUESTION BANKS - SUPER ADMIN AI CONFIGURATION
 * ============================================================
 * Complete question bank management with:
 * - Question library with categories
 * - Question types (MCQ/Coding/Essay/System Design)
 * - Difficulty level management
 * - Topic and tag organization
 * - Add/Edit/Delete questions
 * - Bulk import/export
 * - Question preview and testing
 * - Usage statistics and analytics
 * - Answer key management
 * - Code execution templates
 * - Scoring criteria configuration
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Divider, Tooltip, Card, CardContent,
  CardActions, Alert, AlertTitle, Snackbar, Dialog, DialogTitle, DialogContent,
  DialogActions, FormControl, InputLabel, Select, MenuItem, ToggleButtonGroup,
  ToggleButton, Tabs, Tab, List, ListItem, ListItemText, Badge, Switch,
  Accordion, AccordionSummary, AccordionDetails, RadioGroup, FormControlLabel,
  Radio, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  QuestionAnswer, Add, Search, FilterList, Refresh, CloudDownload, Close,
  ExpandMore, Visibility, Edit, Delete, ContentCopy, Code, Description,
  Psychology, Assignment, Category, LocalOffer, TrendingUp, Assessment,
  CheckCircle, Timer, Star, BarChart, Public, CloudUpload, GetApp,
  PlayArrow, CheckBox, RadioButtonChecked, TextFields, IntegrationInstructions,
  Architecture, MoreVert, Flag, Lock, LockOpen, Save, Cancel, Add as AddIcon,
  Remove, DragIndicator, Preview, Share, FileCopy, Science, Speed,
} from '@mui/icons-material';

// Design System (same as Templates.jsx)
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  background: { default: '#0a0a0f', paper: '#1a1a2e', secondary: '#16162a' },
  border: { main: 'rgba(255,255,255,0.1)', light: 'rgba(255,255,255,0.05)' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

// Styled Components
const PageContainer = styled(Box)({
  minHeight: '100vh',
  background: COLORS.background.default,
  padding: '24px 0',
});

const PageHeader = styled(Box)({
  background: `linear-gradient(135deg, ${COLORS.background.paper} 0%, ${COLORS.background.secondary} 100%)`,
  borderRadius: RADIUS.xl,
  padding: '32px',
  marginBottom: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: color,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const QuestionCard = styled(Card)(({ questiontype }) => {
  const getTypeColor = () => {
    if (questiontype === 'mcq') return COLORS.primary.main;
    if (questiontype === 'coding') return COLORS.success.main;
    if (questiontype === 'essay') return COLORS.info.main;
    if (questiontype === 'system-design') return COLORS.secondary.main;
    return COLORS.warning.main;
  };
  const color = getTypeColor();
  
  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    border: `2px solid ${COLORS.border.main}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      background: color,
    },
    '&:hover': {
      transform: 'translateY(-4px)',
      borderColor: color,
      boxShadow: `0 12px 24px ${alpha(color, 0.25)}`,
    },
  };
});

const TypeChip = styled(Chip)(({ questiontype }) => {
  const getTypeColor = () => {
    if (questiontype === 'mcq') return COLORS.primary.main;
    if (questiontype === 'coding') return COLORS.success.main;
    if (questiontype === 'essay') return COLORS.info.main;
    if (questiontype === 'system-design') return COLORS.secondary.main;
    return COLORS.warning.main;
  };
  const color = getTypeColor();
  
  return {
    background: alpha(color, 0.15),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
    fontWeight: 600,
  };
});

const DifficultyChip = styled(Chip)(({ difficulty }) => {
  const getDifficultyColor = () => {
    if (difficulty === 'expert') return COLORS.error.main;
    if (difficulty === 'advanced') return COLORS.warning.main;
    if (difficulty === 'intermediate') return COLORS.info.main;
    return COLORS.success.main;
  };
  const color = getDifficultyColor();
  
  return {
    background: alpha(color, 0.15),
    color: color,
    fontWeight: 600,
  };
});

const ModernTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.md,
    background: COLORS.background.secondary,
    color: '#fff',
    '& fieldset': { borderColor: COLORS.border.main },
    '&:hover fieldset': { borderColor: COLORS.border.light },
    '&.Mui-focused fieldset': { borderColor: COLORS.primary.main, borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
  '& .MuiInputBase-input': { color: '#fff' },
});

const PrimaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.primary.main, 0.3)}` },
});

const SecondaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  color: '#fff',
  border: `2px solid ${COLORS.border.main}`,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
});

// Question Types
const QUESTION_TYPES = {
  'mcq': {
    name: 'Multiple Choice',
    icon: <RadioButtonChecked />,
    color: COLORS.primary.main,
    description: 'Single or multiple correct answers',
  },
  'coding': {
    name: 'Coding Challenge',
    icon: <Code />,
    color: COLORS.success.main,
    description: 'Write and execute code',
  },
  'essay': {
    name: 'Essay/Descriptive',
    icon: <Description />,
    color: COLORS.info.main,
    description: 'Long-form text answers',
  },
  'system-design': {
    name: 'System Design',
    icon: <Architecture />,
    color: COLORS.secondary.main,
    description: 'Architecture and design questions',
  },
};

// Mock Questions Data
const generateMockQuestions = () => {
  return [
    {
      id: 'Q-001',
      question: 'What is the time complexity of binary search in a sorted array?',
      type: 'mcq',
      category: 'Data Structures & Algorithms',
      difficulty: 'beginner',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctAnswer: 'O(log n)',
      explanation: 'Binary search divides the search space in half with each iteration, resulting in logarithmic time complexity.',
      points: 5,
      timeLimit: 2,
      usageCount: 342,
      avgScore: 78.5,
      tags: ['algorithms', 'complexity', 'search'],
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-002',
      question: 'Implement a function to reverse a linked list in-place.',
      type: 'coding',
      category: 'Data Structures & Algorithms',
      difficulty: 'intermediate',
      codeTemplate: 'function reverseLinkedList(head) {\n  // Your code here\n}',
      expectedOutput: 'Reversed linked list',
      testCases: 5,
      points: 15,
      timeLimit: 30,
      usageCount: 256,
      avgScore: 65.3,
      tags: ['linked-list', 'pointers', 'javascript'],
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-003',
      question: 'Explain the differences between REST and GraphQL APIs. When would you choose one over the other?',
      type: 'essay',
      category: 'System Architecture',
      difficulty: 'advanced',
      minWords: 200,
      maxWords: 500,
      scoringCriteria: ['Technical accuracy', 'Use cases', 'Trade-offs', 'Real-world examples'],
      points: 20,
      timeLimit: 20,
      usageCount: 189,
      avgScore: 72.8,
      tags: ['api', 'rest', 'graphql', 'architecture'],
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-004',
      question: 'Design a URL shortening service like bit.ly. Consider scalability, database design, and API endpoints.',
      type: 'system-design',
      category: 'System Design',
      difficulty: 'expert',
      evaluationPoints: [
        'Database schema design',
        'Scalability considerations',
        'Caching strategy',
        'API design',
        'Analytics tracking',
      ],
      points: 30,
      timeLimit: 45,
      usageCount: 145,
      avgScore: 68.2,
      tags: ['system-design', 'scalability', 'database', 'api'],
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-005',
      question: 'What is the difference between let, const, and var in JavaScript?',
      type: 'mcq',
      category: 'Programming Languages',
      difficulty: 'beginner',
      options: [
        'No difference, they are interchangeable',
        'let and const are block-scoped, var is function-scoped',
        'var is block-scoped, let and const are function-scoped',
        'Only var can be reassigned',
      ],
      correctAnswer: 'let and const are block-scoped, var is function-scoped',
      explanation: 'ES6 introduced let and const with block scope, while var has function scope. const cannot be reassigned.',
      points: 5,
      timeLimit: 2,
      usageCount: 523,
      avgScore: 82.4,
      tags: ['javascript', 'es6', 'variables'],
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-006',
      question: 'Describe a challenging technical problem you solved and the approach you took.',
      type: 'essay',
      category: 'Behavioral',
      difficulty: 'intermediate',
      minWords: 150,
      maxWords: 400,
      scoringCriteria: ['Problem complexity', 'Solution approach', 'Impact', 'Learning'],
      points: 15,
      timeLimit: 15,
      usageCount: 412,
      avgScore: 75.6,
      tags: ['behavioral', 'problem-solving', 'experience'],
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
    {
      id: 'Q-007',
      question: 'Implement a debounce function in JavaScript.',
      type: 'coding',
      category: 'JavaScript',
      difficulty: 'intermediate',
      codeTemplate: 'function debounce(func, delay) {\n  // Your code here\n}',
      expectedOutput: 'Function that delays execution',
      testCases: 4,
      points: 12,
      timeLimit: 25,
      usageCount: 298,
      avgScore: 70.2,
      tags: ['javascript', 'functions', 'optimization'],
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
      active: false,
    },
    {
      id: 'Q-008',
      question: 'Design a distributed cache system with high availability and consistency.',
      type: 'system-design',
      category: 'System Design',
      difficulty: 'expert',
      evaluationPoints: [
        'Cache eviction policies',
        'Consistency models',
        'Replication strategy',
        'Failure handling',
        'Performance optimization',
      ],
      points: 35,
      timeLimit: 50,
      usageCount: 98,
      avgScore: 64.7,
      tags: ['caching', 'distributed-systems', 'redis', 'consistency'],
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      active: true,
    },
  ];
};

const MOCK_QUESTIONS = generateMockQuestions();

// Main Component
const QuestionBanks = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [addQuestionOpen, setAddQuestionOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [viewMode, setViewMode] = useState('grid');

  // Add Question State
  const [questionText, setQuestionText] = useState('');
  const [questionType, setQuestionType] = useState('mcq');
  const [questionCategory, setQuestionCategory] = useState('Data Structures & Algorithms');
  const [questionDifficulty, setQuestionDifficulty] = useState('intermediate');

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_QUESTIONS.length;
    const active = MOCK_QUESTIONS.filter(q => q.active).length;
    const totalUsage = MOCK_QUESTIONS.reduce((acc, q) => acc + q.usageCount, 0);
    const avgScore = (MOCK_QUESTIONS.reduce((acc, q) => acc + q.avgScore, 0) / total).toFixed(1);

    return { total, active, totalUsage, avgScore };
  }, []);

  // Filtered Questions
  const filteredQuestions = useMemo(() => {
    let filtered = [...MOCK_QUESTIONS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(question =>
        question.question.toLowerCase().includes(q) ||
        question.category.toLowerCase().includes(q) ||
        question.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(q => q.type === typeFilter);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(q => q.category === categoryFilter);
    }

    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(q => q.difficulty === difficultyFilter);
    }

    if (statusFilter === 'active') {
      filtered = filtered.filter(q => q.active);
    } else if (statusFilter === 'inactive') {
      filtered = filtered.filter(q => !q.active);
    }

    return filtered;
  }, [searchQuery, typeFilter, categoryFilter, difficultyFilter, statusFilter]);

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(MOCK_QUESTIONS.map(q => q.category))];
  }, []);

  // Handlers
  const handleAddQuestion = () => {
    setSnackbar({ open: true, message: 'Question added successfully!', severity: 'success' });
    setAddQuestionOpen(false);
    setQuestionText('');
  };

  const handleCloneQuestion = (question) => {
    setSnackbar({ open: true, message: `Question "${question.id}" cloned successfully`, severity: 'success' });
  };

  const handleToggleStatus = (question) => {
    const newStatus = !question.active;
    setSnackbar({ 
      open: true, 
      message: `Question ${newStatus ? 'activated' : 'deactivated'}`, 
      severity: newStatus ? 'success' : 'warning' 
    });
  };

  const handleDeleteQuestion = (question) => {
    setSnackbar({ open: true, message: `Question "${question.id}" deleted`, severity: 'error' });
  };

  const handlePreview = (question) => {
    setSelectedQuestion(question);
    setPreviewModalOpen(true);
  };

  const handleBulkImport = () => {
    setSnackbar({ open: true, message: 'Bulk import started - Processing questions...', severity: 'info' });
  };

  const handleBulkExport = () => {
    setSnackbar({ open: true, message: 'Exporting questions to CSV...', severity: 'info' });
  };

  // Render Add Question Dialog
  const renderAddQuestionDialog = () => (
    <Dialog
      open={addQuestionOpen}
      onClose={() => setAddQuestionOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: COLORS.background.paper,
          borderRadius: RADIUS.xl,
          border: `1px solid ${COLORS.border.main}`,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Add New Question
          </Typography>
          <IconButton onClick={() => setAddQuestionOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <FormControl fullWidth>
            <InputLabel sx={{ color: COLORS.text.tertiary }}>Question Type</InputLabel>
            <Select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              sx={{
                borderRadius: RADIUS.md,
                background: COLORS.background.secondary,
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
              }}
            >
              {Object.entries(QUESTION_TYPES).map(([key, type]) => (
                <MenuItem key={key} value={key}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {type.icon}
                    <Box>
                      <Typography>{type.name}</Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        {type.description}
                      </Typography>
                    </Box>
                  </Stack>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <ModernTextField
            fullWidth
            multiline
            rows={4}
            label="Question Text"
            placeholder="Enter the question..."
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
          />

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Category</InputLabel>
                <Select
                  value={questionCategory}
                  onChange={(e) => setQuestionCategory(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Difficulty</InputLabel>
                <Select
                  value={questionDifficulty}
                  onChange={(e) => setQuestionDifficulty(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  {['beginner', 'intermediate', 'advanced', 'expert'].map(diff => (
                    <MenuItem key={diff} value={diff}>
                      {diff.charAt(0).toUpperCase() + diff.slice(1)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {questionType === 'mcq' && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Answer Options
              </Typography>
              <Stack spacing={1.5}>
                {[1, 2, 3, 4].map(i => (
                  <ModernTextField
                    key={i}
                    fullWidth
                    size="small"
                    label={`Option ${i}`}
                    placeholder={`Enter option ${i}`}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {questionType === 'coding' && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Code Template
              </Typography>
              <ModernTextField
                fullWidth
                multiline
                rows={6}
                placeholder="function solution() {&#10;  // Your code here&#10;}"
                sx={{ fontFamily: 'monospace' }}
              />
            </Box>
          )}

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <ModernTextField
                fullWidth
                type="number"
                label="Points"
                defaultValue={10}
              />
            </Grid>
            <Grid item xs={6}>
              <ModernTextField
                fullWidth
                type="number"
                label="Time Limit (minutes)"
                defaultValue={5}
              />
            </Grid>
          </Grid>

          <ModernTextField
            fullWidth
            label="Tags (comma-separated)"
            placeholder="e.g., javascript, arrays, sorting"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setAddQuestionOpen(false)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleAddQuestion} startIcon={<Save />}>
          Add Question
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  // Render Preview Modal
  const renderPreviewModal = () => (
    <Dialog
      open={previewModalOpen}
      onClose={() => setPreviewModalOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: COLORS.background.paper,
          borderRadius: RADIUS.xl,
          border: `1px solid ${COLORS.border.main}`,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack spacing={0.5}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Question Preview
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedQuestion?.id}
            </Typography>
          </Stack>
          <IconButton onClick={() => setPreviewModalOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* Question Text */}
          <Box>
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <TypeChip label={QUESTION_TYPES[selectedQuestion?.type]?.name} questiontype={selectedQuestion?.type} />
              <DifficultyChip label={selectedQuestion?.difficulty} difficulty={selectedQuestion?.difficulty} />
              <Chip label={selectedQuestion?.category} sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
            </Stack>
            <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Typography sx={{ color: '#fff', fontSize: '1.1rem', lineHeight: 1.6 }}>
                {selectedQuestion?.question}
              </Typography>
            </Paper>
          </Box>

          {/* MCQ Options */}
          {selectedQuestion?.type === 'mcq' && selectedQuestion?.options && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Answer Options
              </Typography>
              <Stack spacing={1.5}>
                {selectedQuestion.options.map((option, i) => (
                  <Paper 
                    key={i} 
                    sx={{ 
                      p: 2, 
                      background: option === selectedQuestion.correctAnswer ? alpha(COLORS.success.main, 0.1) : COLORS.background.secondary,
                      border: `1px solid ${option === selectedQuestion.correctAnswer ? COLORS.success.main : COLORS.border.main}`,
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        background: option === selectedQuestion.correctAnswer ? COLORS.success.main : COLORS.background.paper,
                        color: '#fff',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                      }}>
                        {String.fromCharCode(65 + i)}
                      </Avatar>
                      <Typography sx={{ color: '#fff' }}>{option}</Typography>
                      {option === selectedQuestion.correctAnswer && (
                        <Chip label="Correct" size="small" icon={<CheckCircle />} sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      )}
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Box>
          )}

          {/* Coding Template */}
          {selectedQuestion?.type === 'coding' && selectedQuestion?.codeTemplate && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Code Template
              </Typography>
              <Paper sx={{ p: 2, background: '#1e1e1e', border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                <Typography sx={{ color: '#d4d4d4', fontFamily: 'monospace', whiteSpace: 'pre', fontSize: '0.9rem' }}>
                  {selectedQuestion.codeTemplate}
                </Typography>
              </Paper>
            </Box>
          )}

          {/* System Design Points */}
          {selectedQuestion?.type === 'system-design' && selectedQuestion?.evaluationPoints && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Evaluation Points
              </Typography>
              <Stack spacing={1}>
                {selectedQuestion.evaluationPoints.map((point, i) => (
                  <Paper key={i} sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                        {point}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Box>
          )}

          {/* Explanation */}
          {selectedQuestion?.explanation && (
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                Explanation
              </Typography>
              <Paper sx={{ p: 2, background: alpha(COLORS.info.main, 0.05), border: `1px solid ${COLORS.info.main}` }}>
                <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                  {selectedQuestion.explanation}
                </Typography>
              </Paper>
            </Box>
          )}

          {/* Metadata */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Question Metadata
            </Typography>
            <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Grid container spacing={2}>
                {[
                  { label: 'Points', value: selectedQuestion?.points },
                  { label: 'Time Limit', value: `${selectedQuestion?.timeLimit} min` },
                  { label: 'Usage Count', value: selectedQuestion?.usageCount },
                  { label: 'Avg Score', value: `${selectedQuestion?.avgScore}%` },
                ].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {item.value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Box>

          {/* Tags */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Tags
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {selectedQuestion?.tags?.map((tag, i) => (
                <Chip
                  key={i}
                  label={tag}
                  sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main, mb: 1 }}
                />
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setPreviewModalOpen(false)}>
          Close
        </SecondaryButton>
        <PrimaryButton startIcon={<Edit />}>
          Edit Question
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <QuestionAnswer sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Question Banks
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage interview questions across all categories
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" flexWrap="wrap">
                <SecondaryButton startIcon={<CloudUpload />} onClick={handleBulkImport}>
                  Import
                </SecondaryButton>
                <SecondaryButton startIcon={<GetApp />} onClick={handleBulkExport}>
                  Export
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />} onClick={() => setAddQuestionOpen(true)}>
                  Add Question
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Questions', value: stats.total, icon: <QuestionAnswer />, color: COLORS.primary.main },
            { label: 'Active Questions', value: stats.active, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Total Usage', value: stats.totalUsage, icon: <TrendingUp />, color: COLORS.info.main },
            { label: 'Avg Score', value: `${stats.avgScore}%`, icon: <Assessment />, color: COLORS.warning.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color, mb: 1.5 }}>
                  {stat.icon}
                </Avatar>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Toolbar */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} alignItems={{ lg: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <ModernTextField
                size="small"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: COLORS.text.tertiary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 300 }}
              />
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  {Object.entries(QUESTION_TYPES).map(([key, type]) => (
                    <MenuItem key={key} value={key}>{type.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 180 }}>
                <Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 130 }}>
                <Select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Difficulty</MenuItem>
                  {['beginner', 'intermediate', 'advanced', 'expert'].map(diff => (
                    <MenuItem key={diff} value={diff}>
                      {diff.charAt(0).toUpperCase() + diff.slice(1)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, v) => v && setViewMode(v)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    color: '#fff',
                    borderColor: COLORS.border.main,
                    '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                  },
                }}
              >
                <ToggleButton value="grid">Grid</ToggleButton>
                <ToggleButton value="table">Table</ToggleButton>
              </ToggleButtonGroup>
              <Chip
                label={`${filteredQuestions.length} questions`}
                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}
              />
            </Stack>
          </Stack>
        </GlassCard>

        {/* Questions Grid */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredQuestions.map((question, i) => (
              <Grid item xs={12} md={6} lg={4} key={question.id}>
                <QuestionCard questiontype={question.type} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <CardContent>
                    <Stack spacing={2}>
                      {/* Header */}
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ width: 40, height: 40, background: alpha(QUESTION_TYPES[question.type].color, 0.15), color: QUESTION_TYPES[question.type].color }}>
                            {QUESTION_TYPES[question.type].icon}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                              {question.id}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {question.category}
                            </Typography>
                          </Box>
                        </Stack>
                        {question.active ? (
                          <Chip icon={<CheckCircle />} label="Active" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                        ) : (
                          <Chip icon={<Cancel />} label="Inactive" size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                        )}
                      </Stack>

                      <Divider sx={{ borderColor: COLORS.border.main }} />

                      {/* Question Text */}
                      <Box sx={{ minHeight: 80 }}>
                        <Typography sx={{ color: '#fff', fontSize: '0.95rem', lineHeight: 1.5 }}>
                          {question.question.length > 120 ? question.question.substring(0, 120) + '...' : question.question}
                        </Typography>
                      </Box>

                      {/* Type & Difficulty */}
                      <Stack direction="row" spacing={1}>
                        <TypeChip label={QUESTION_TYPES[question.type].name} questiontype={question.type} size="small" />
                        <DifficultyChip label={question.difficulty} difficulty={question.difficulty} size="small" />
                      </Stack>

                      {/* Stats */}
                      <Grid container spacing={1}>
                        {[
                          { label: 'Points', value: question.points, icon: <Star /> },
                          { label: 'Time', value: `${question.timeLimit}m`, icon: <Timer /> },
                          { label: 'Used', value: question.usageCount, icon: <TrendingUp /> },
                          { label: 'Score', value: `${question.avgScore}%`, icon: <Assessment /> },
                        ].map((stat, idx) => (
                          <Grid item xs={6} key={idx}>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              {React.cloneElement(stat.icon, { sx: { fontSize: 14, color: COLORS.text.tertiary } })}
                              <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                                {stat.label}: <span style={{ color: '#fff', fontWeight: 600 }}>{stat.value}</span>
                              </Typography>
                            </Stack>
                          </Grid>
                        ))}
                      </Grid>

                      {/* Tags */}
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ minHeight: 28 }}>
                        {question.tags.slice(0, 3).map((tag, idx) => (
                          <Chip
                            key={idx}
                            label={tag}
                            size="small"
                            sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main, fontSize: '0.65rem' }}
                          />
                        ))}
                        {question.tags.length > 3 && (
                          <Chip label={`+${question.tags.length - 3}`} size="small" sx={{ background: COLORS.background.secondary, color: COLORS.text.tertiary }} />
                        )}
                      </Stack>
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                      <Tooltip title="Preview">
                        <IconButton size="small" onClick={() => handlePreview(question)} sx={{ color: COLORS.primary.main }}>
                          <Visibility />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton size="small" sx={{ color: COLORS.info.main }}>
                          <Edit />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Clone">
                        <IconButton size="small" onClick={() => handleCloneQuestion(question)} sx={{ color: COLORS.success.main }}>
                          <ContentCopy />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={question.active ? "Deactivate" : "Activate"}>
                        <IconButton size="small" onClick={() => handleToggleStatus(question)} sx={{ color: question.active ? COLORS.warning.main : COLORS.success.main }}>
                          {question.active ? <LockOpen /> : <Lock />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => handleDeleteQuestion(question)} sx={{ color: COLORS.error.main }}>
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </CardActions>
                </QuestionCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <GlassCard>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ background: COLORS.background.secondary }}>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ID</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Question</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Difficulty</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Points</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Usage</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredQuestions.map((question) => (
                    <TableRow key={question.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                      <TableCell sx={{ color: COLORS.primary.main, fontWeight: 600 }}>{question.id}</TableCell>
                      <TableCell sx={{ color: '#fff', maxWidth: 300 }}>
                        {question.question.length > 60 ? question.question.substring(0, 60) + '...' : question.question}
                      </TableCell>
                      <TableCell>
                        <TypeChip label={QUESTION_TYPES[question.type].name} questiontype={question.type} size="small" />
                      </TableCell>
                      <TableCell sx={{ color: COLORS.text.secondary }}>{question.category}</TableCell>
                      <TableCell>
                        <DifficultyChip label={question.difficulty} difficulty={question.difficulty} size="small" />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{question.points}</TableCell>
                      <TableCell sx={{ color: COLORS.text.secondary }}>{question.usageCount}</TableCell>
                      <TableCell>
                        <Chip
                          label={question.active ? 'Active' : 'Inactive'}
                          size="small"
                          sx={{
                            background: question.active ? COLORS.success.bg : COLORS.error.bg,
                            color: question.active ? COLORS.success.main : COLORS.error.main,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5}>
                          <Tooltip title="Preview">
                            <IconButton size="small" onClick={() => handlePreview(question)} sx={{ color: COLORS.primary.main }}>
                              <Visibility />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit">
                            <IconButton size="small" sx={{ color: COLORS.info.main }}>
                              <Edit />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" onClick={() => handleDeleteQuestion(question)} sx={{ color: COLORS.error.main }}>
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
        )}

        {/* Add Question Dialog */}
        {renderAddQuestionDialog()}

        {/* Preview Modal */}
        {renderPreviewModal()}

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default QuestionBanks;