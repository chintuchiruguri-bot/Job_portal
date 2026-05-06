import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Paper, Button, Card, CardContent, Typography, Grid, Stack, Avatar, Divider, Chip, Container, LinearProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import { School as SchoolIcon, Assessment as AssessmentIcon, EmojiEvents as TrophyIcon, Star as StarIcon, CheckCircle as CheckCircleIcon, Timeline as TimelineIcon, Speed as SpeedIcon, SignalCellularAlt as SignalIcon, LocalFireDepartment as FireIcon, PlayArrow as PlayIcon, ArrowBack as ArrowBackIcon, TrendingUp as TrendingUpIcon } from '@mui/icons-material';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: '#ffffff',
  borderRadius: 16,
  border: '1px solid #e2e8f0',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
  },
}));

const CourseCard = styled(Card)(({ theme }) => ({
  padding: 0,
  backgroundColor: '#ffffff',
  borderRadius: 16,
  border: '1px solid #e2e8f0',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
    borderColor: '#667eea',
  },
}));

const CardInner = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  height: '100%',
  padding: theme.spacing(3),
}));

const StatChip = styled(Box)(({ color = '#3498db' }) => ({
  padding: '6px 14px',
  borderRadius: 20,
  fontSize: '0.75rem',
  fontWeight: 700,
  backgroundColor: color + '15',
  color: color,
  display: 'inline-block',
  border: `1px solid ${color}30`,
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  backgroundColor: '#e2e8f0',
  '& .MuiLinearProgress-bar': {
    borderRadius: 5,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

const SkillGapAnalysis = () => {
  const navigate = useNavigate();

  // Mock data - replace with real data in production
  const skillGaps = [
    { 
      skill: 'Cloud Computing', 
      current: 65, 
      required: 85,
      priority: 'High',
      impact: 'Critical for modern architecture',
      trend: 'Growing',
      demand: 92
    },
    { 
      skill: 'Data Structures', 
      current: 78, 
      required: 90,
      priority: 'Medium',
      impact: 'Foundation for optimization',
      trend: 'Stable',
      demand: 88
    },
    { 
      skill: 'System Design', 
      current: 45, 
      required: 80,
      priority: 'High',
      impact: 'Essential for senior roles',
      trend: 'Growing',
      demand: 95
    },
    { 
      skill: 'DevOps', 
      current: 55, 
      required: 75,
      priority: 'Medium',
      impact: 'Automation & deployment',
      trend: 'Growing',
      demand: 85
    },
  ];

  const recommendedCourses = [
    { 
      title: 'Advanced System Design',
      platform: 'Coursera',
      duration: '12 weeks',
      level: 'Advanced',
      rating: 4.8,
      enrolled: '12.5K',
      skills: ['Distributed Systems', 'Scalability', 'Design Patterns'],
      matchScore: 95,
      certificate: true
    },
    { 
      title: 'AWS Cloud Practitioner',
      platform: 'AWS',
      duration: '8 weeks',
      level: 'Intermediate',
      rating: 4.7,
      enrolled: '15K',
      skills: ['Cloud Services', 'AWS', 'Infrastructure'],
      matchScore: 92,
      certificate: true
    },
    { 
      title: 'DevOps Fundamentals',
      platform: 'Udacity',
      duration: '10 weeks',
      level: 'Intermediate',
      rating: 4.6,
      enrolled: '8.2K',
      skills: ['CI/CD', 'Docker', 'Kubernetes'],
      matchScore: 88,
      certificate: true
    },
  ];

  const overallStats = [
    { label: 'Skills Analyzed', value: skillGaps.length, icon: <AssessmentIcon />, color: '#667eea' },
    { label: 'Avg Gap', value: '22%', icon: <TimelineIcon />, color: '#f59e0b' },
    { label: 'Courses Match', value: recommendedCourses.length, icon: <SchoolIcon />, color: '#10b981' },
    { label: 'Priority Skills', value: skillGaps.filter(s => s.priority === 'High').length, icon: <FireIcon />, color: '#ef4444' },
  ];

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="xl">
        {/* Hero Header */}
        <Paper
          elevation={0}
          sx={{
            mb: 5,
            p: 5,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={3}>
              <Avatar
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  width: 80,
                  height: 80,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <AssessmentIcon sx={{ fontSize: 48 }} />
              </Avatar>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    letterSpacing: '-0.02em',
                    fontSize: { xs: '2rem', md: '2.75rem' },
                  }}
                >
                  Skill Gap Analysis
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    opacity: 0.95,
                    fontWeight: 400,
                    lineHeight: 1.6,
                  }}
                >
                  Analyze your current skill levels against industry requirements and get personalized recommendations
                </Typography>
              </Box>
            </Stack>
          </Box>
          <Box
            sx={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 280,
              height: 280,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.1)',
              zIndex: 0
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: -40,
              right: 120,
              width: 200,
              height: 200,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.08)',
              zIndex: 0
            }}
          />
        </Paper>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {overallStats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                elevation={0}
                sx={{
                  background: 'white',
                  borderRadius: 3,
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  position: 'relative',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
                    borderColor: stat.color
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        bgcolor: `${stat.color}15`,
                        color: stat.color,
                        width: 56,
                        height: 56
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                    <Box>
                      <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 0.5 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Main Content */}
        <StyledPaper>
          {/* Skill Gap Assessment Section */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 4,
              border: '1px solid #e2e8f0',
              borderRadius: 2,
              bgcolor: '#f8fafc'
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: '#667eea', width: 48, height: 48 }}>
                <SpeedIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                  Skill Gap Assessment
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Identify areas for improvement and track your progress
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Grid container spacing={3} sx={{ mb: 5 }}>
            {skillGaps.map((skill, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    border: '1px solid #e2e8f0',
                    borderRadius: 2,
                    p: 3,
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                      borderColor: skill.priority === 'High' ? '#ef4444' : '#10b981',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            bgcolor: skill.priority === 'High' ? '#fef2f2' : '#f0fdf4',
                            color: skill.priority === 'High' ? '#ef4444' : '#10b981'
                          }}
                        >
                          {skill.skill.charAt(0)}
                        </Avatar>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                          {skill.skill}
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
                        Current: <strong>{skill.current}%</strong> / Required: <strong>{skill.required}%</strong>
                      </Typography>
                    </Box>
                    <StatChip color={skill.priority === 'High' ? '#ef4444' : '#10b981'}>
                      {skill.priority} Priority
                    </StatChip>
                  </Stack>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                        Progress to Goal
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 700 }}>
                        {Math.round((skill.current / skill.required) * 100)}%
                      </Typography>
                    </Stack>
                    <ProgressBar variant="determinate" value={Math.min(100, (skill.current / skill.required) * 100)} />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 0.5 }}>
                        Impact: {skill.impact}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <SignalIcon sx={{ fontSize: 16, color: '#667eea' }} />
                        <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 600 }}>
                          Market Demand: {skill.demand}%
                        </Typography>
                      </Stack>
                    </Box>
                    <Chip
                      icon={<TrendingUpIcon sx={{ fontSize: 16 }} />}
                      label={`${skill.trend} Trend`}
                      size="small"
                      sx={{
                        bgcolor: '#eef2ff',
                        color: '#667eea',
                        fontWeight: 600,
                        border: '1px solid #c7d2fe'
                      }}
                    />
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Personalized Learning Path Section */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              mb: 4,
              border: '1px solid #e2e8f0',
              borderRadius: 2,
              bgcolor: '#f8fafc'
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: '#10b981', width: 48, height: 48 }}>
                <SchoolIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                  Personalized Learning Path
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Curated courses tailored to bridge your skill gaps
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            {recommendedCourses.map((course, index) => (
              <Grid item xs={12} md={4} key={index}>
                <CourseCard elevation={0}>
                  <CardInner>
                    <Box>
                      {/* Course Header */}
                      <Box sx={{ mb: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                          <Avatar
                            sx={{
                              width: 48,
                              height: 48,
                              bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              fontSize: '1.25rem',
                              fontWeight: 700
                            }}
                          >
                            {course.platform.charAt(0)}
                          </Avatar>
                          <Chip
                            label={`${course.matchScore}% Match`}
                            size="small"
                            sx={{
                              bgcolor: '#f0fdf4',
                              color: '#16a34a',
                              fontWeight: 700,
                              border: '1px solid #bbf7d0'
                            }}
                          />
                        </Stack>

                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
                          {course.title}
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                          <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 600 }}>
                            {course.platform}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#cbd5e1' }}>•</Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {course.duration}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#cbd5e1' }}>•</Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {course.level}
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Course Stats */}
                      <Box sx={{ mb: 3 }}>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <StarIcon sx={{ fontSize: 18, color: '#fbbf24' }} />
                            <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>
                              {course.rating}
                            </Typography>
                          </Stack>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            ({course.enrolled} enrolled)
                          </Typography>
                          {course.certificate && (
                            <Chip
                              icon={<CheckCircleIcon sx={{ fontSize: 14 }} />}
                              label="Certificate"
                              size="small"
                              sx={{
                                height: 24,
                                bgcolor: '#eef2ff',
                                color: '#667eea',
                                fontSize: '0.7rem',
                                fontWeight: 600
                              }}
                            />
                          )}
                        </Stack>

                        {/* Skills Tags */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                          {course.skills.map((skill, idx) => (
                            <Chip
                              key={idx}
                              label={skill}
                              size="small"
                              sx={{
                                bgcolor: '#f1f5f9',
                                color: '#475569',
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                height: 26,
                                border: '1px solid #e2e8f0'
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    </Box>

                    {/* Action Button */}
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<PlayIcon />}
                      sx={{
                        borderRadius: 2,
                        py: 1.5,
                        textTransform: 'none',
                        fontWeight: 600,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
                          boxShadow: '0 6px 16px rgba(102, 126, 234, 0.5)',
                          transform: 'translateY(-2px)'
                        },
                        transition: 'all 0.3s ease-in-out'
                      }}
                    >
                      Start Course
                    </Button>
                  </CardInner>
                </CourseCard>
              </Grid>
            ))}
          </Grid>

          {/* Action Buttons */}
          <Divider sx={{ my: 4 }} />

          <Stack direction="row" spacing={2} justifyContent="flex-start">
            <Button 
              variant="contained" 
              startIcon={<TrophyIcon />}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
                  boxShadow: '0 6px 16px rgba(102, 126, 234, 0.5)'
                }
              }}
            >
              Start Learning
            </Button>
            <Button 
              variant="outlined" 
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(-1)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                color: '#64748b',
                borderColor: '#e2e8f0',
                '&:hover': { 
                  borderColor: '#667eea',
                  bgcolor: 'rgba(102, 126, 234, 0.04)',
                  color: '#667eea'
                }
              }}
            >
              Go Back
            </Button>
          </Stack>
        </StyledPaper>
      </Container>
    </Box>
  );
};

export default SkillGapAnalysis;