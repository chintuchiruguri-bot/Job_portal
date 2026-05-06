import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  Grid, 
  Divider, 
  Chip,
  Container,
  LinearProgress 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import BarChartIcon from '@mui/icons-material/BarChart';
import TimelineIcon from '@mui/icons-material/Timeline';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import StarIcon from '@mui/icons-material/Star';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: '#ffffff',
  borderRadius: 16,
  border: '1px solid #e5e7eb',
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  },
}));

const StatCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: '#ffffff',
  borderRadius: 12,
  border: '1px solid #e5e7eb',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
  },
}));

const HighlightCard = styled(Box)(({ theme, gradient }) => ({
  padding: theme.spacing(3),
  borderRadius: 12,
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
  },
}));

const SalaryRangeBar = styled(Box)(({ theme, value }) => ({
  height: 12,
  borderRadius: 6,
  backgroundColor: '#e5e7eb',
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    width: `${value}%`,
    background: 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)',
    borderRadius: 6,
    transition: 'width 0.8s ease',
  },
}));

const IconBox = styled(Box)(({ theme, bgcolor }) => ({
  width: 56,
  height: 56,
  borderRadius: 12,
  backgroundColor: bgcolor || '#eff6ff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
}));

const SalaryInsight = () => {
  const navigate = useNavigate();

  // Mock salary data
  const salaryData = {
    currentEstimate: '₹18.5 LPA',
    marketRange: {
      min: '₹15 LPA',
      max: '₹22 LPA',
      median: '₹18 LPA'
    },
    experience: '5 years',
    location: 'Bangalore',
    industry: 'Technology',
    role: 'Senior Software Engineer',
    percentile: 75,
    trending: '+12%',
    breakdown: [
      { factor: 'Experience', impact: '+15%', base: '₹12 LPA', color: '#3b82f6' },
      { factor: 'Skills', impact: '+25%', base: '₹15 LPA', color: '#8b5cf6' },
      { factor: 'Location', impact: '+10%', base: '₹16.5 LPA', color: '#10b981' },
      { factor: 'Industry', impact: '+12%', base: '₹18.5 LPA', color: '#f59e0b' }
    ],
    skills: [
      { name: 'Cloud Architecture', impact: '+25%', demand: 'High', color: '#3b82f6' },
      { name: 'AI/ML', impact: '+20%', demand: 'Very High', color: '#8b5cf6' },
      { name: 'System Design', impact: '+18%', demand: 'High', color: '#10b981' },
      { name: 'DevOps', impact: '+15%', demand: 'High', color: '#f59e0b' }
    ],
    comparisons: [
      { level: 'Entry Level', range: '₹5-8 LPA', trend: '+8%', color: '#fef3c7' },
      { level: 'Mid Level', range: '₹8-15 LPA', trend: '+10%', color: '#dbeafe' },
      { level: 'Senior Level', range: '₹15-25 LPA', trend: '+12%', color: '#dcfce7' },
      { level: 'Lead Level', range: '₹25-40 LPA', trend: '+15%', color: '#f3e8ff' }
    ]
  };

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box sx={{
              width: 48,
              height: 48,
              borderRadius: 2.5,
              bgcolor: '#eff6ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #bfdbfe'
            }}>
              <MonetizationOnIcon sx={{ fontSize: 28, color: '#2563eb' }} />
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#111827' }}>
                Salary Insights
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                Comprehensive salary analysis based on your profile, skills, and market trends
              </Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12}>
            <StyledPaper>
              {/* Top Highlight Cards */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={6}>
                  <HighlightCard gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <MonetizationOnIcon sx={{ fontSize: 32 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Your Estimated Worth
                        </Typography>
                      </Box>
                      <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
                        {salaryData.currentEstimate}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.95 }}>
                        {salaryData.role}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, bgcolor: 'rgba(255, 255, 255, 0.2)', p: 1.5, borderRadius: 2 }}>
                      <TrendingUpIcon sx={{ fontSize: 20 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {salaryData.trending} increase from last year
                      </Typography>
                    </Box>
                  </HighlightCard>
                </Grid>

                <Grid item xs={12} md={6}>
                  <HighlightCard gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)">
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <ShowChartIcon sx={{ fontSize: 32 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Market Position
                        </Typography>
                      </Box>
                      <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
                        Top {100 - salaryData.percentile}%
                      </Typography>
                      <Box sx={{ mb: 2 }}>
                        <SalaryRangeBar value={salaryData.percentile} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                          <Typography variant="caption" sx={{ opacity: 0.9 }}>
                            {salaryData.marketRange.min}
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.9 }}>
                            {salaryData.marketRange.max}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ opacity: 0.95 }}>
                      You're earning more than {salaryData.percentile}% of professionals in your field
                    </Typography>
                  </HighlightCard>
                </Grid>
              </Grid>

              {/* Profile Factors */}
              <Box sx={{ mb: 4, p: 3, bgcolor: '#f9fafb', borderRadius: 3, border: '1px solid #e5e7eb' }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827' }}>
                  Profile Factors
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <IconBox bgcolor="#dbeafe">
                        <WorkIcon sx={{ color: '#2563eb', fontSize: 28 }} />
                      </IconBox>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Experience
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                          {salaryData.experience}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <IconBox bgcolor="#dcfce7">
                        <LocationOnIcon sx={{ color: '#16a34a', fontSize: 28 }} />
                      </IconBox>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Location
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                          {salaryData.location}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <IconBox bgcolor="#faf5ff">
                        <SchoolIcon sx={{ color: '#9333ea', fontSize: 28 }} />
                      </IconBox>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Industry
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                          {salaryData.industry}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Salary Breakdown */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827' }}>
                  Salary Breakdown
                </Typography>
                <Grid container spacing={3}>
                  {salaryData.breakdown.map((item, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                      <StatCard>
                        <Box>
                          <IconBox bgcolor={`${item.color}15`}>
                            <BarChartIcon sx={{ color: item.color, fontSize: 24 }} />
                          </IconBox>
                          <Typography variant="subtitle2" sx={{ mb: 1.5, color: '#374151', fontWeight: 600 }}>
                            {item.factor}
                          </Typography>
                          <Typography variant="h4" sx={{ color: item.color, fontWeight: 800, mb: 1 }}>
                            {item.impact}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Base: {item.base}
                          </Typography>
                        </Box>
                      </StatCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Experience Level Comparison */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827' }}>
                  Experience Level Comparison
                </Typography>
                <Grid container spacing={3}>
                  {salaryData.comparisons.map((level, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                      <StatCard>
                        <Box>
                          <Box sx={{ 
                            p: 1.5, 
                            bgcolor: level.color, 
                            borderRadius: 2, 
                            display: 'inline-block',
                            mb: 2
                          }}>
                            <TimelineIcon sx={{ 
                              color: level.color === '#fef3c7' ? '#d97706' :
                                     level.color === '#dbeafe' ? '#2563eb' :
                                     level.color === '#dcfce7' ? '#16a34a' : '#9333ea',
                              fontSize: 24 
                            }} />
                          </Box>
                          <Typography variant="subtitle2" sx={{ mb: 1, color: '#111827', fontWeight: 700 }}>
                            {level.level}
                          </Typography>
                          <Typography variant="h6" sx={{ mb: 2, fontWeight: 800, color: '#374151' }}>
                            {level.range}
                          </Typography>
                        </Box>
                        <Chip
                          icon={<TrendingUpIcon sx={{ fontSize: 16 }} />}
                          label={level.trend}
                          size="small"
                          sx={{
                            bgcolor: '#dcfce7',
                            color: '#16a34a',
                            fontWeight: 700,
                            fontSize: '0.75rem'
                          }}
                        />
                      </StatCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Skill-Based Salary Impact */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827' }}>
                  Skill-Based Salary Impact
                </Typography>
                <Grid container spacing={3}>
                  {salaryData.skills.map((skill, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                      <StatCard>
                        <Box>
                          <IconBox bgcolor={`${skill.color}15`}>
                            <StarIcon sx={{ color: skill.color, fontSize: 24 }} />
                          </IconBox>
                          <Typography variant="subtitle2" sx={{ color: '#374151', mb: 1, fontWeight: 600 }}>
                            {skill.name}
                          </Typography>
                          <Typography variant="h4" sx={{ color: skill.color, fontWeight: 800, mb: 2 }}>
                            {skill.impact}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                            Market Demand
                          </Typography>
                          <Chip
                            label={skill.demand}
                            size="small"
                            sx={{
                              bgcolor: '#eff6ff',
                              color: '#2563eb',
                              fontWeight: 700,
                              fontSize: '0.7rem',
                              height: 24
                            }}
                          />
                        </Box>
                      </StatCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Pro Tips */}
              <Box sx={{ 
                p: 3, 
                bgcolor: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                borderRadius: 3,
                border: '1px solid #c7d2fe',
                mb: 4
              }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: '#eef2ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <TrendingUpIcon sx={{ color: '#6366f1', fontSize: 24 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
                      💡 Pro Tips to Increase Your Salary
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      • Upskill in high-demand areas like Cloud Architecture and AI/ML
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      • Consider relocating to high-paying tech hubs
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      • Negotiate based on your top 25% market position
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button 
                  variant="contained" 
                  startIcon={<DownloadIcon />}
                  size="large"
                  sx={{ 
                    bgcolor: '#2563eb',
                    textTransform: 'none',
                    fontWeight: 700,
                    px: 4,
                    borderRadius: 2,
                    '&:hover': { 
                      bgcolor: '#1d4ed8',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                    },
                    transition: 'all 0.2s ease'
                  }}
                >
                  Download Full Report
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate(-1)}
                  size="large"
                  sx={{ 
                    color: '#6b7280',
                    borderColor: '#d1d5db',
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 3,
                    borderRadius: 2,
                    '&:hover': { 
                      borderColor: '#9ca3af',
                      bgcolor: '#f9fafb'
                    },
                  }}
                >
                  Back to Insights
                </Button>
              </Box>
            </StyledPaper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SalaryInsight;