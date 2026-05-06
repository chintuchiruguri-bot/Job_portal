import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Typography, Grid, Divider, Chip, List, Container, LinearProgress } from '@mui/material';
import { List, WorkOutline, School, Assessment, Stars, Timeline, Speed, EmojiEvents, LocalOffer, TrendingFlat, ArrowForward, Tag, BarChart, Cloud, VideoCall } from '@mui/icons-material';
import InsightsIcon from '@mui/icons-material/Insights';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: '#ffffff',
  borderRadius: 16,
  border: '1px solid #e5e7eb',
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  },
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 4,
  backgroundColor: '#e5e7eb',
  '& .MuiLinearProgress-bar': {
    borderRadius: 4,
  },
}));

const GradientButton = styled(Button)(({ color = 'primary' }) => ({
  background: color === 'primary'
    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    : color === 'success'
    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    : 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  color: '#ffffff',
  textTransform: 'none',
  borderRadius: 8,
  padding: '10px 20px',
  fontWeight: 700,
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  '&:hover': {
    opacity: 0.9,
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
  },
}));

const StatCard = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(2.5),
  borderRadius: 12,
  backgroundColor: '#f9fafb',
  border: '1px solid #e5e7eb',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: '#f3f4f6',
    transform: 'translateY(-2px)',
  },
}));

const CardInner = styled(CardContent)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: '24px',
}));

const SkillBar = ({ name, pct, color = '#3498db', delay = 0 }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151', fontSize: '0.875rem' }}>
          {name}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 700, color: color, fontSize: '0.875rem' }}>
          {pct}%
        </Typography>
      </Box>
      <Box sx={{ width: '100%', height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
        <Box sx={{
          height: '100%',
          width: mounted ? `${pct}%` : '0%',
          background: color,
          borderRadius: 4,
          transition: 'width 900ms cubic-bezier(.2,.8,.2,1)'
        }} />
      </Box>
    </Box>
  );
};

// Mock data (replace with real API data in production)
const marketInsights = {
  jobMarketHealth: 85,
  topSkills: [
    { name: 'Python', demand: 92, color: '#e11d48' },
    { name: 'React', demand: 88, color: '#3b82f6' },
    { name: 'AI/ML', demand: 95, color: '#8b5cf6' },
  ],
  salaryRange: '₹8-15 LPA',
  jobGrowth: '65%',
  activeJobs: '2,547',
  recommendedSkills: [
    'Machine Learning',
    'Docker',
    'Cloud Computing',
    'System Design',
  ],
  careerProgress: 72,
  profileStrength: 85,
};

// Job market skills list
const jobMarketSkills = [
  { name: 'React & TypeScript', pct: 35, color: '#3b82f6' },
  { name: 'AI/Machine Learning', pct: 28, color: '#8b5cf6' },
  { name: 'Cloud Architecture', pct: 22, color: '#10b981' },
  { name: 'Python', pct: 18, color: '#eab308' },
  { name: 'DevOps', pct: 10, color: '#f97316' },
  { name: 'Cybersecurity', pct: 32, color: '#ef4444' },
];

const CareerInsights = () => {
  const navigate = useNavigate();

  const marketStats = [
    { icon: TrendingUp, label: 'Market Health', value: '85%', color: '#2563eb', bgColor: '#eff6ff' },
    { icon: Briefcase, label: 'Active Jobs', value: '2,547', color: '#16a34a', bgColor: '#f0fdf4' },
    { icon: Tag, label: 'Salary Range', value: '₹8-15 LPA', color: '#9333ea', bgColor: '#faf5ff' },
    { icon: BarChart, label: 'YoY Growth', value: '65%', color: '#ea580c', bgColor: '#fff7ed' },
  ];

  const topSkills = [
    { name: 'Python', percentage: 92, color: '#e11d48' },
    { name: 'React', percentage: 88, color: '#3b82f6' },
    { name: 'AI/ML', percentage: 95, color: '#8b5cf6' },
  ];

  const recommendedSkills = [
    'Machine Learning',
    'Docker',
    'Cloud Computing',
    'System Design'
  ];

  const jobTrends = [
    { skill: 'React & TypeScript', percentage: 35, color: '#3b82f6' },
    { skill: 'AI/Machine Learning', percentage: 28, color: '#8b5cf6' },
    { skill: 'Cloud Architecture', percentage: 22, color: '#10b981' },
    { skill: 'Python', percentage: 18, color: '#eab308' },
    { skill: 'DevOps', percentage: 10, color: '#f97316' },
    { skill: 'Cybersecurity', percentage: 32, color: '#ef4444' },
  ];

  const careerActions = [
    {
      icon: Briefcase,
      title: 'Complete System Design Course',
      subtitle: 'Recommended next step',
      action: 'START',
      color: '#dbeafe',
      borderColor: '#bfdbfe',
      iconBg: '#bfdbfe',
      iconColor: '#2563eb',
      buttonColor: '#2563eb'
    },
    {
      icon: Cloud,
      title: 'Learn Cloud Computing',
      subtitle: 'High demand skill',
      action: 'EXPLORE',
      color: '#dcfce7',
      borderColor: '#bbf7d0',
      iconBg: '#bbf7d0',
      iconColor: '#16a34a',
      buttonColor: '#16a34a'
    },
    {
      icon: VideoCall,
      title: 'Practice Mock Interviews',
      subtitle: 'Improve your chances',
      action: 'PRACTICE',
      color: '#f3e8ff',
      borderColor: '#d8b4fe',
      iconBg: '#d8b4fe',
      iconColor: '#9333ea',
      buttonColor: '#9333ea'
    },
  ];

  const aiTools = [
    {
      icon: Briefcase,
      title: 'AI Job Match',
      subtitle: 'Find Perfect Jobs',
      color: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
      path: '/ai-job-match'
    },
    {
      icon: Target,
      title: 'Resume Scan',
      subtitle: 'AI-powered review',
      color: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
      path: '/resume-scan'
    },
    {
      icon: BarChart,
      title: 'Salary Insight',
      subtitle: 'Know your worth',
      color: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
      path: '/salary-insight'
    },
    {
      icon: BookOpen,
      title: 'Skill Gap Analysis',
      subtitle: 'Up skill yourself strategically',
      color: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      path: '/skill-gap'
    },
  ];

  const handleActionClick = (path) => {
    if (path) navigate(path);
    else console.log('Action clicked', path);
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
              <InsightsIcon sx={{ fontSize: 28, color: '#2563eb' }} />
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#111827' }}>
                AI Career Insights
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                Personalized insights for your career growth based on current market trends
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Top Row - 3 Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Market Overview */}
          <Grid item xs={12} lg={4}>
            <StyledCard>
              <CardInner>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
                  Market Overview
                </Typography>
                <Grid container spacing={2}>
                  {marketStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <Grid item xs={6} key={idx}>
                        <StatCard>
                          <Box sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 3,
                            bgcolor: stat.bgColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 1.5
                          }}>
                            <Icon sx={{ fontSize: 28, color: stat.color }} />
                          </Box>
                          <Typography variant="h5" sx={{ fontWeight: 800, color: '#111827', mb: 0.5, fontSize: '1.5rem' }}>
                            {stat.value}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                            {stat.label}
                          </Typography>
                        </StatCard>
                      </Grid>
                    );
                  })}
                </Grid>
              </CardInner>
            </StyledCard>
          </Grid>

          {/* Profile Strength */}
          <Grid item xs={12} lg={4}>
            <StyledCard>
              <CardInner>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: '#fef3c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Stars sx={{ fontSize: 24, color: '#f59e0b' }} />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
                        Profile Strength
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Complete to stand out
                      </Typography>
                    </Box>
                  </Box>
                  <Chip 
                    label={`${marketInsights.profileStrength}%`}
                    sx={{
                      fontWeight: 700,
                      bgcolor: '#dcfce7',
                      color: '#16a34a',
                      fontSize: '0.875rem',
                      height: 32
                    }}
                  />
                </Box>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block', fontSize: '0.75rem' }}>
                    Progress to 100%
                  </Typography>
                  <ProgressBar 
                    variant="determinate" 
                    value={marketInsights.profileStrength}
                    sx={{
                      height: 10,
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                      }
                    }}
                  />
                </Box>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  fullWidth
                  size="large"
                  sx={{
                    borderColor: '#2563eb',
                    color: '#2563eb',
                    '&:hover': { 
                      bgcolor: '#eff6ff', 
                      borderColor: '#2563eb',
                      transform: 'translateY(-2px)'
                    },
                    textTransform: 'none',
                    borderRadius: 2,
                    py: 1.25,
                    fontWeight: 600,
                    transition: 'all 0.2s ease'
                  }}
                >
                  Complete Your Profile
                </Button>
              </CardInner>
            </StyledCard>
          </Grid>

          {/* Job Market Insights */}
          <Grid item xs={12} lg={4}>
            <StyledCard>
              <CardInner>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                  <Box sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: '#dbeafe',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <TrendingUp sx={{ fontSize: 24, color: '#2563eb' }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
                      Job Market Insights
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Trending skills and industries
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  {jobTrends.slice(0, 4).map((trend, idx) => (
                    <Box key={idx}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#374151' }}>
                          {trend.skill}
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: trend.color, fontSize: '0.8rem' }}>
                          {trend.percentage}%
                        </Typography>
                      </Box>
                      <Box sx={{ width: '100%', height: 6, background: '#e5e7eb', borderRadius: 3, overflow: 'hidden', mb: 1.5 }}>
                        <Box sx={{
                          height: '100%',
                          width: `${trend.percentage}%`,
                          background: trend.color,
                          borderRadius: 3
                        }} />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardInner>
            </StyledCard>
          </Grid>
        </Grid>

        {/* Bottom Row - 2 Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Top Skills in Demand */}
          <Grid item xs={12} lg={4}>
            <StyledCard>
              <CardInner>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
                  Top Skills in Demand
                </Typography>
                <Box sx={{ mb: 3 }}>
                  {topSkills.map((skill, idx) => (
                    <Box key={idx} sx={{ mb: 2.5 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem', color: '#374151' }}>
                          {skill.name}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: skill.color, fontSize: '0.875rem' }}>
                          {skill.percentage}%
                        </Typography>
                      </Box>
                      <ProgressBar
                        variant="determinate"
                        value={skill.percentage}
                        sx={{
                          '& .MuiLinearProgress-bar': { backgroundColor: skill.color }
                        }}
                      />
                    </Box>
                  ))}
                </Box>
                <Divider sx={{ my: 2.5 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#374151', fontSize: '0.9rem' }}>
                    Recommended Skills to Learn
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {recommendedSkills.map((skill, idx) => (
                      <Chip
                        key={idx}
                        label={skill}
                        size="small"
                        sx={{
                          bgcolor: '#eff6ff',
                          color: '#1e40af',
                          border: '1px solid #bfdbfe',
                          fontWeight: 600,
                          fontSize: '0.8rem'
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </CardInner>
            </StyledCard>
          </Grid>

          {/* Your Career Progress */}
          <Grid item xs={12} lg={8}>
            <StyledCard>
              <CardInner>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: '#f0fdf4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Gauge sx={{ fontSize: 24, color: '#16a34a' }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', fontSize: '1.125rem' }}>
                      Your Career Progress
                    </Typography>
                  </Box>
                  <Chip 
                    label={`${marketInsights.careerProgress}%`}
                    sx={{
                      fontWeight: 700,
                      bgcolor: '#dcfce7',
                      color: '#16a34a',
                      fontSize: '0.875rem',
                      height: 32
                    }}
                  />
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block', fontSize: '0.75rem' }}>
                    Overall Progress
                  </Typography>
                  <ProgressBar
                    variant="determinate"
                    value={marketInsights.careerProgress}
                    sx={{
                      height: 10,
                      '& .MuiLinearProgress-bar': { 
                        background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)' 
                      }
                    }}
                  />
                </Box>

                <Grid container spacing={2}>
                  {careerActions.map((action, idx) => {
                    const Icon = action.icon;
                    return (
                      <Grid item xs={12} md={4} key={idx}>
                        <Box sx={{
                          border: `1px solid ${action.borderColor}`,
                          borderRadius: 3,
                          p: 2.5,
                          backgroundColor: action.color,
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                          }
                        }}>
                          <Box sx={{
                            width: 44,
                            height: 44,
                            borderRadius: 2,
                            backgroundColor: action.iconBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2
                          }}>
                            <Icon sx={{ color: action.iconColor, fontSize: 22 }} />
                          </Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#111827', mb: 0.5, fontSize: '0.9rem' }}>
                            {action.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, fontSize: '0.75rem' }}>
                            {action.subtitle}
                          </Typography>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{
                              bgcolor: action.buttonColor,
                              '&:hover': { bgcolor: action.buttonColor, opacity: 0.9 },
                              textTransform: 'none',
                              borderRadius: 2,
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              py: 1
                            }}
                          >
                            {action.action}
                          </Button>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </CardInner>
            </StyledCard>
          </Grid>
        </Grid>

        {/* AI Career Insights Tools */}
        <StyledCard>
          <CardInner>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#111827', mb: 1 }}>
                AI Career Insights
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                Personalized intelligence for your career growth
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {aiTools.map((tool, idx) => {
                const Icon = tool.icon;
                return (
                  <Grid item xs={12} sm={6} md={3} key={idx}>
                    <Button
                      onClick={() => handleActionClick(tool.path)}
                      sx={{
                        width: '100%',
                        background: tool.color,
                        color: 'white',
                        borderRadius: 3,
                        p: 3.5,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        textTransform: 'none',
                        '&:hover': {
                          opacity: 0.9,
                          transform: 'translateY(-4px)',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
                        },
                        transition: 'all 0.3s ease',
                        minHeight: 140
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mb: 2.5 }}>
                        <Icon sx={{ fontSize: 36 }} />
                        <ArrowForward sx={{ fontSize: 22, opacity: 0.9 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.75, textAlign: 'left', fontSize: '1.125rem' }}>
                        {tool.title}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.95, textAlign: 'left', fontSize: '0.875rem' }}>
                        {tool.subtitle}
                      </Typography>
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </CardInner>
        </StyledCard>
      </Container>
    </Box>
  );
};

export default CareerInsights;