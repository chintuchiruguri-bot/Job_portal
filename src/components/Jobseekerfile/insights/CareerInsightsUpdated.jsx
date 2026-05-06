import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Typography, Grid, Chip, List, LinearProgress } from '@mui/material';
import { List, WorkOutline, School, Assessment, Stars, Timeline, Speed, EmojiEvents, LocalOffer, TrendingFlat, ArrowForward, Tag, BarChart, Cloud, VideoCall } from '@mui/icons-material';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: '#ffffff',
  borderRadius: theme.spacing(2.5),
  border: '1px solid #e2e8f0',
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.05)',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  },
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 6,
  borderRadius: 3,
  backgroundColor: theme?.palette?.grey?.[200] || '#e0e0e0',
  '& .MuiLinearProgress-bar': {
    borderRadius: 3,
  },
}));

const GradientButton = styled(Button)(({ color = 'primary' }) => ({
  background: color === 'primary'
    ? 'linear-gradient(to right, #3498db, #2980b9)'
    : color === 'success'
    ? 'linear-gradient(to right, #2ecc71, #27ae60)'
    : 'linear-gradient(to right, #9b59b6, #8e44ad)',
  color: '#ffffff',
  textTransform: 'none',
  borderRadius: 8,
  padding: '8px 16px',
  '&:hover': {
    opacity: 0.9,
  },
}));

const StatCard = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(2),
}));

const CardInner = styled(CardContent)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
}));

const SkillBar = ({ name, pct, color = '#3498db', delay = 0 }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.25 }}>
      <Box sx={{ width: '20%', minWidth: 140 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{name}</Typography>
      </Box>
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="caption" color="text.secondary">&nbsp;</Typography>
          <Typography variant="caption" color="text.secondary">{pct}%</Typography>
        </Box>
        <Box sx={{ width: '100%', height: 12, background: '#f1f3f4', borderRadius: 8, overflow: 'hidden' }}>
          <Box sx={{
            height: '100%',
            width: mounted ? `${pct}%` : '0%',
            background: color,
            transition: 'width 900ms cubic-bezier(.2,.8,.2,1)'
          }} />
        </Box>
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
  salaryRange: '₹20-35 LPA',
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
    { icon: TrendingUp, label: 'Market Health', value: '85%', color: '#2563eb' },
    { icon: Briefcase, label: 'Active Jobs', value: '2,547', color: '#16a34a' },
    { icon: Tag, label: 'Salary Range', value: '₹20-35 LPA', color: '#9333ea' },
    { icon: BarChart, label: 'YoY Growth', value: '65%', color: '#ea580c' },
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
    <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff', p: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, color: '#111827', mb: 1 }}>
            AI Career Insights
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Personalized insights for your career growth based on current market trends
          </Typography>
        </Box>

        {/* Market Overview - Full Width */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12}>
            <StyledCard>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Market Overview
                </Typography>
                <Grid container spacing={4}>
                  {marketStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <Grid item xs={12} sm={6} md={3} key={idx}>
                        <Box sx={{ textAlign: 'center', p: 2 }}>
                          <Icon sx={{ fontSize: 40, color: stat.color, mb: 2 }} />
                          <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
                            {stat.value}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {stat.label}
                          </Typography>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>

        {/* Second Row - Profile Strength and Job Market Insights */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Profile Strength */}
          <Grid item xs={12} lg={6}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Profile Strength</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#2563eb' }}>
                    {marketInsights.profileStrength}%
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                    Progress
                  </Typography>
                  <ProgressBar variant="determinate" value={marketInsights.profileStrength} sx={{ backgroundColor: '#e5e7eb' }} />
                </Box>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  fullWidth
                  sx={{
                    borderColor: '#2563eb',
                    color: '#2563eb',
                    '&:hover': { bgcolor: '#eff6ff', borderColor: '#3b82f6' },
                    textTransform: 'none',
                    borderRadius: 2,
                    py: 1
                  }}
                >
                  Complete Your Profile
                </Button>
              </CardContent>
            </StyledCard>
          </Grid>

          {/* Job Market Insights */}
          <Grid item xs={12} lg={6}>
            <StyledCard>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
                  Job Market Insights
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                  Trending skills and industries, right now
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {jobTrends.map((trend, idx) => (
                    <Box key={idx}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>{trend.skill}</Typography>
                        <Typography variant="caption" color="text.secondary">{trend.percentage}%</Typography>
                      </Box>
                      <Box sx={{ width: '100%', height: 6, background: '#e5e7eb', borderRadius: 3, overflow: 'hidden' }}>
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
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>

        {/* Bottom Row - 2 Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Top Skills in Demand */}
          <Grid item xs={12} lg={4}>
            <StyledCard>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Top Skills in Demand
                </Typography>
                <Box sx={{ mb: 3 }}>
                  {topSkills.map((skill, idx) => (
                    <Box key={idx} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>{skill.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{skill.percentage}%</Typography>
                      </Box>
                      <ProgressBar
                        variant="determinate"
                        value={skill.percentage}
                        sx={{
                          backgroundColor: '#e5e7eb',
                          '& .MuiLinearProgress-bar': { backgroundColor: skill.color }
                        }}
                      />
                    </Box>
                  ))}
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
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
                          color: '#1d4ed8',
                          border: '1px solid #bfdbfe',
                          fontWeight: 500,
                          borderRadius: 2
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>

          {/* Your Career Progress */}
          <Grid item xs={12} lg={8}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Your Career Progress</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Gauge sx={{ color: '#16a34a' }} />
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#16a34a' }}>
                      {marketInsights.careerProgress}%
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                    Overall Progress
                  </Typography>
                  <ProgressBar
                    variant="determinate"
                    value={marketInsights.careerProgress}
                    sx={{
                      height: 12,
                      backgroundColor: '#e5e7eb',
                      '& .MuiLinearProgress-bar': { backgroundColor: '#16a34a' }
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
                          p: 2,
                          backgroundColor: action.color,
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column'
                        }}>
                          <Box sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            backgroundColor: action.iconBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2
                          }}>
                            <Icon sx={{ color: action.iconColor, fontSize: 20 }} />
                          </Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#111827', mb: 0.5 }}>
                            {action.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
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
                              fontWeight: 500,
                              py: 0.75
                            }}
                          >
                            {action.action}
                          </Button>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>

        {/* AI Career Insights Tools */}
        <StyledCard>
          <CardContent>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
                AI Career Insights
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Personalized intelligence for your career growth
              </Typography>
            </Box>
            <Grid container spacing={2}>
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
                        p: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        textTransform: 'none',
                        '&:hover': {
                          opacity: 0.9,
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        },
                        transition: 'all 0.2s ease-in-out',
                        minHeight: 120
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mb: 2 }}>
                        <Icon sx={{ fontSize: 32 }} />
                        <ArrowForward sx={{ fontSize: 20, opacity: 0.8 }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, textAlign: 'left' }}>
                        {tool.title}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9, textAlign: 'left' }}>
                        {tool.subtitle}
                      </Typography>
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </CardContent>
        </StyledCard>
      </Box>
    </Box>
  );
};

export default CareerInsights;
