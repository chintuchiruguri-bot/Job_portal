// ================================================================
// SCORE BREAKDOWN COMPONENT
// Detailed scoring visualization and analysis
// Features: Category scores, Weighted calc, Trends, Comparison
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Grid,
  Chip,
  Divider,
  Card,
  CardContent,
  LinearProgress,
  Tooltip,
  IconButton,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Badge,
  Avatar,
} from '@mui/material';
import {
  ExpandMore as ExpandIcon,
  ExpandLess as CollapseIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  TrendingFlat as FlatIcon,
  Star as StarIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Info as InfoIcon,
  Assessment as AssessmentIcon,
  Timeline as TimelineIcon,
  EmojiEvents as TrophyIcon,
  Warning as WarningIcon,
  Lightbulb as InsightIcon,
  CompareArrows as CompareIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Cell,
  LineChart,
  Line,
  Legend,
  Area,
  AreaChart,
} from 'recharts';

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

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

// Styled Components
const CategoryCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.4s ease-out`,
  '&:hover': {
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    transform: 'translateY(-4px)',
  },
}));

const ScoreCircle = styled(Box)(({ theme, score }) => {
  const getColor = () => {
    if (score >= 90) return theme.palette.success.main;
    if (score >= 75) return theme.palette.info.main;
    if (score >= 60) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  return {
    width: 100,
    height: 100,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `conic-gradient(${getColor()} ${score * 3.6}deg, ${alpha(getColor(), 0.1)} 0deg)`,
    position: 'relative',
    animation: `${pulse} 2s ease-in-out infinite`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 8,
      borderRadius: '50%',
      background: 'white',
    },
  };
});

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 12,
  borderRadius: 6,
  '& .MuiLinearProgress-bar': {
    borderRadius: 6,
    background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
    backgroundSize: '200% 100%',
    animation: `${shimmer} 2s linear infinite`,
  },
}));

const TrendBadge = styled(Chip)(({ theme, trend }) => {
  const getColor = () => {
    switch (trend) {
      case 'up':
        return { bg: theme.palette.success.main, icon: <TrendingUpIcon /> };
      case 'down':
        return { bg: theme.palette.error.main, icon: <TrendingDownIcon /> };
      default:
        return { bg: theme.palette.info.main, icon: <FlatIcon /> };
    }
  };

  const config = getColor();

  return {
    backgroundColor: alpha(config.bg, 0.1),
    color: config.bg,
    border: `1.5px solid ${alpha(config.bg, 0.3)}`,
    fontWeight: 700,
  };
});

// Mock Data
const mockScoreData = {
  overall: 87,
  categories: [
    {
      id: 1,
      name: 'Technical Skills',
      score: 92,
      weight: 40,
      trend: 'up',
      icon: <AssessmentIcon />,
      color: '#667eea',
      criteria: [
        { name: 'Coding Skills', score: 95, maxScore: 100 },
        { name: 'Problem Solving', score: 90, maxScore: 100 },
        { name: 'System Design', score: 92, maxScore: 100 },
        { name: 'Algorithms', score: 90, maxScore: 100 },
      ],
    },
    {
      id: 2,
      name: 'Communication',
      score: 88,
      weight: 25,
      trend: 'up',
      icon: <TimelineIcon />,
      color: '#10b981',
      criteria: [
        { name: 'Verbal Communication', score: 90, maxScore: 100 },
        { name: 'Presentation Skills', score: 85, maxScore: 100 },
        { name: 'Active Listening', score: 90, maxScore: 100 },
      ],
    },
    {
      id: 3,
      name: 'Problem Solving',
      score: 85,
      weight: 20,
      trend: 'flat',
      icon: <InsightIcon />,
      color: '#3b82f6',
      criteria: [
        { name: 'Analytical Thinking', score: 88, maxScore: 100 },
        { name: 'Creative Solutions', score: 82, maxScore: 100 },
        { name: 'Decision Making', score: 85, maxScore: 100 },
      ],
    },
    {
      id: 4,
      name: 'Cultural Fit',
      score: 82,
      weight: 15,
      trend: 'up',
      icon: <TrophyIcon />,
      color: '#f59e0b',
      criteria: [
        { name: 'Team Collaboration', score: 85, maxScore: 100 },
        { name: 'Company Values Alignment', score: 80, maxScore: 100 },
        { name: 'Work Ethic', score: 82, maxScore: 100 },
      ],
    },
  ],
  comparison: {
    average: 75,
    topPerformer: 95,
    position: 87,
  },
  historicalScores: [
    { round: 'Screening', score: 78 },
    { round: 'Technical', score: 85 },
    { round: 'Final', score: 87 },
  ],
};

const ScoreBreakdown = ({ scoreData = mockScoreData, showComparison = true, showTrends = true }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const data = scoreData;

  const getScoreColor = (score) => {
    if (score >= 90) return theme.palette.success.main;
    if (score >= 75) return theme.palette.info.main;
    if (score >= 60) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  const calculateWeightedScore = () => {
    const total = data.categories.reduce((sum, cat) => sum + (cat.score * cat.weight / 100), 0);
    return Math.round(total);
  };

  // Prepare radar chart data
  const radarData = data.categories.map(cat => ({
    category: cat.name,
    score: cat.score,
    fullMark: 100,
  }));

  // Prepare comparison data
  const comparisonData = [
    { name: 'Average', score: data.comparison.average },
    { name: 'Your Score', score: data.comparison.position },
    { name: 'Top Performer', score: data.comparison.topPerformer },
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Overall Score Section */}
        <Paper
          sx={{
            p: 4,
            mb: 3,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            }}
          />
          <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
              <ScoreCircle score={data.overall}>
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  <Typography variant="h2" fontWeight={900} sx={{ color: 'primary.main' }}>
                    {data.overall}
                  </Typography>
                </Box>
              </ScoreCircle>
              <Typography variant="h6" fontWeight={700} sx={{ mt: 2 }}>
                Overall Score
              </Typography>
              <Chip
                label={getScoreLabel(data.overall)}
                sx={{
                  mt: 1,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 700,
                }}
              />
            </Grid>

            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="h5" fontWeight={700} gutterBottom>
                    Performance Summary
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    Comprehensive evaluation across all assessment criteria
                  </Typography>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
                      <Typography variant="h4" fontWeight={700}>
                        {calculateWeightedScore()}
                      </Typography>
                      <Typography variant="caption">Weighted Score</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
                      <Typography variant="h4" fontWeight={700}>
                        {data.categories.length}
                      </Typography>
                      <Typography variant="caption">Categories</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
                      <Typography variant="h4" fontWeight={700}>
                        {data.categories.filter(c => c.score >= 85).length}
                      </Typography>
                      <Typography variant="caption">Strengths</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
                      <Typography variant="h4" fontWeight={700}>
                        {data.categories.filter(c => c.trend === 'up').length}
                      </Typography>
                      <Typography variant="caption">Improved</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Category Breakdown */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {data.categories.map((category) => (
            <Grid item xs={12} sm={6} md={3} key={category.id}>
              <CategoryCard>
                <CardContent>
                  <Stack spacing={2}>
                    {/* Category Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Box sx={{ color: category.color }}>
                        {category.icon}
                      </Box>
                      {showTrends && (
                        <TrendBadge
                          size="small"
                          trend={category.trend}
                          icon={
                            category.trend === 'up' ? <TrendingUpIcon sx={{ fontSize: 16 }} /> :
                            category.trend === 'down' ? <TrendingDownIcon sx={{ fontSize: 16 }} /> :
                            <FlatIcon sx={{ fontSize: 16 }} />
                          }
                        />
                      )}
                    </Stack>

                    {/* Category Name */}
                    <Typography variant="h6" fontWeight={700}>
                      {category.name}
                    </Typography>

                    {/* Score Display */}
                    <Box sx={{ textAlign: 'center', my: 2 }}>
                      <Typography variant="h3" fontWeight={900} sx={{ color: getScoreColor(category.score) }}>
                        {category.score}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        out of 100
                      </Typography>
                    </Box>

                    {/* Progress Bar */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          Weight: {category.weight}%
                        </Typography>
                        <Typography variant="caption" fontWeight={700} sx={{ color: getScoreColor(category.score) }}>
                          {getScoreLabel(category.score)}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={category.score}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: alpha(category.color, 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: category.color,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>

                    {/* Expand Details */}
                    <Box sx={{ textAlign: 'center' }}>
                      <IconButton
                        size="small"
                        onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                      >
                        {expandedCategory === category.id ? <CollapseIcon /> : <ExpandIcon />}
                      </IconButton>
                    </Box>

                    {/* Detailed Criteria */}
                    <Collapse in={expandedCategory === category.id}>
                      <Divider sx={{ my: 2 }} />
                      <Stack spacing={1.5}>
                        {category.criteria.map((criterion, idx) => (
                          <Box key={idx}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" fontWeight={600}>
                                {criterion.name}
                              </Typography>
                              <Typography variant="caption" fontWeight={700} sx={{ color: getScoreColor(criterion.score) }}>
                                {criterion.score}/{criterion.maxScore}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(criterion.score / criterion.maxScore) * 100}
                              sx={{
                                height: 4,
                                borderRadius: 2,
                                bgcolor: alpha(getScoreColor(criterion.score), 0.1),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: getScoreColor(criterion.score),
                                  borderRadius: 2,
                                },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>
                    </Collapse>
                  </Stack>
                </CardContent>
              </CategoryCard>
            </Grid>
          ))}
        </Grid>

        {/* Visualization Section */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Radar Chart */}
          <Grid item xs={12} md={6}>
            <CategoryCard>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Performance Radar
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke={alpha(theme.palette.divider, 0.3)} />
                    <PolarAngleAxis dataKey="category" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke={theme.palette.primary.main}
                      fill={theme.palette.primary.main}
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </CategoryCard>
          </Grid>

          {/* Historical Trend */}
          {data.historicalScores && data.historicalScores.length > 0 && (
            <Grid item xs={12} md={6}>
              <CategoryCard>
                <CardContent>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Score Progression
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data.historicalScores}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.8} />
                          <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.2)} />
                      <XAxis dataKey="round" />
                      <YAxis domain={[0, 100]} />
                      <RechartsTooltip />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke={theme.palette.primary.main}
                        fillOpacity={1}
                        fill="url(#colorScore)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </CategoryCard>
            </Grid>
          )}
        </Grid>

        {/* Comparison Section */}
        {showComparison && (
          <CategoryCard sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <CompareIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Comparative Analysis
                </Typography>
              </Stack>
              <Divider sx={{ mb: 3 }} />
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={comparisonData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.2)} />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="name" type="category" />
                  <RechartsTooltip />
                  <Bar dataKey="score" radius={[0, 8, 8, 0]}>
                    {comparisonData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.name === 'Your Score'
                            ? theme.palette.primary.main
                            : entry.name === 'Top Performer'
                            ? theme.palette.success.main
                            : theme.palette.info.main
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </CategoryCard>
        )}

        {/* Detailed Table */}
        <CategoryCard>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Detailed Score Breakdown
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell align="center"><strong>Score</strong></TableCell>
                    <TableCell align="center"><strong>Weight</strong></TableCell>
                    <TableCell align="center"><strong>Weighted Score</strong></TableCell>
                    <TableCell align="center"><strong>Performance</strong></TableCell>
                    {showTrends && <TableCell align="center"><strong>Trend</strong></TableCell>}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.categories.map((category) => (
                    <TableRow key={category.id} hover>
                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Box sx={{ color: category.color }}>{category.icon}</Box>
                          <Typography variant="body2" fontWeight={600}>
                            {category.name}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={700} sx={{ color: getScoreColor(category.score) }}>
                          {category.score}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={`${category.weight}%`} size="small" />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={700}>
                          {Math.round(category.score * category.weight / 100)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={getScoreLabel(category.score)}
                          size="small"
                          sx={{
                            bgcolor: alpha(getScoreColor(category.score), 0.1),
                            color: getScoreColor(category.score),
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      {showTrends && (
                        <TableCell align="center">
                          <TrendBadge size="small" trend={category.trend} />
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                  <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                    <TableCell colSpan={3}>
                      <Typography variant="body1" fontWeight={700}>
                        Total Weighted Score
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="h6" fontWeight={900} sx={{ color: 'primary.main' }}>
                        {calculateWeightedScore()}
                      </Typography>
                    </TableCell>
                    <TableCell colSpan={showTrends ? 2 : 1} />
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </CategoryCard>

        {/* Insights */}
        <Alert
          severity="info"
          icon={<InsightIcon />}
          sx={{ mt: 3, borderRadius: 3 }}
        >
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Performance Insights
          </Typography>
          <Typography variant="body2">
            The candidate demonstrates strong performance across all categories, with particular excellence 
            in Technical Skills ({data.categories[0].score}/100). Areas showing positive trends indicate 
            continuous improvement and growth potential.
          </Typography>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default ScoreBreakdown;