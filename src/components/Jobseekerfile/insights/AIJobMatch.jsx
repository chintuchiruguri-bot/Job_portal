import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  Grid, 
  Chip, 
  Avatar, 
  Divider, 
  Stack,
  Container,
  Card,
  CardContent,
  LinearProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import BoltIcon from '@mui/icons-material/Bolt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarIcon from '@mui/icons-material/Star';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import ShareIcon from '@mui/icons-material/Share';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(4),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
    opacity: 0.4,
  },
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  backgroundColor: '#fff',
  borderRadius: '24px',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
  border: '1px solid rgba(255, 255, 255, 0.8)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    boxShadow: '0 24px 80px rgba(102, 126, 234, 0.25)',
    transform: 'translateY(-4px)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.02) 100%)',
    zIndex: 0,
  },
  '& > *': {
    position: 'relative',
    zIndex: 1,
  },
}));

const JobCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  border: '2px solid',
  borderColor: 'rgba(145, 158, 171, 0.12)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 20px 48px rgba(102, 126, 234, 0.2)',
    borderColor: 'rgba(102, 126, 234, 0.4)',
    '&::before': {
      height: '6px',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'height 0.3s ease-in-out',
  },
}));

const MatchChip = styled(Chip)(({ theme, score }) => ({
  height: 32,
  borderRadius: 10,
  fontWeight: 700,
  fontSize: '0.85rem',
  background: score >= 90 
    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' 
    : score >= 85
    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  color: '#ffffff',
  border: 'none',
  boxShadow: score >= 90
    ? '0 4px 12px rgba(16, 185, 129, 0.4)'
    : score >= 85
    ? '0 4px 12px rgba(59, 130, 246, 0.4)'
    : '0 4px 12px rgba(245, 158, 11, 0.4)',
  '& .MuiChip-icon': {
    color: '#ffffff',
  },
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: '#eef2ff',
  color: '#4338ca',
  fontWeight: 600,
  fontSize: '0.8rem',
  borderRadius: 8,
  border: '1px solid #c7d2fe',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: '#e0e7ff',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 8px rgba(67, 56, 202, 0.2)',
  },
}));

const HeaderCard = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
  borderRadius: '20px',
  padding: theme.spacing(4),
  marginBottom: theme.spacing(4),
  border: '1px solid rgba(102, 126, 234, 0.2)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const StatsCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
  border: '1px solid rgba(145, 158, 171, 0.12)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.15)',
  },
}));

const AIJobMatch = () => {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);

  const jobMatches = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'TechCorp Solutions',
      location: 'Bangalore, India',
      matchScore: 95,
      skills: ['React', 'Node.js', 'AWS', 'TypeScript'],
      salary: '₹25-35 LPA',
      experience: '5-7 years',
      companyLogo: 'T',
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Innovation Labs',
      location: 'Hyderabad, India',
      matchScore: 92,
      skills: ['JavaScript', 'Python', 'MongoDB', 'Docker'],
      salary: '₹18-28 LPA',
      experience: '3-5 years',
      companyLogo: 'I',
    },
    {
      id: 3,
      title: 'Lead Developer',
      company: 'Digital Dynamics',
      location: 'Mumbai, India',
      matchScore: 88,
      skills: ['React', 'Azure', 'TypeScript', 'GraphQL'],
      salary: '₹22-32 LPA',
      experience: '4-6 years',
      companyLogo: 'D',
    },
  ];

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const stats = [
    { label: 'Total Matches', value: '127', icon: <WorkIcon />, color: '#667eea' },
    { label: 'Best Match', value: '95%', icon: <EmojiEventsIcon />, color: '#10b981' },
    { label: 'Applied', value: '12', icon: <TrendingUpIcon />, color: '#f59e0b' },
  ];

  return (
    <GradientBackground>
      <Container maxWidth="lg">
        <StyledPaper elevation={0}>
          {/* Header Section */}
          <HeaderCard>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box 
                  sx={{ 
                    width: 64, 
                    height: 64, 
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                  }}
                >
                  <BoltIcon sx={{ fontSize: 40, color: '#ffffff' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ color: '#1e293b', fontWeight: 700, mb: 0.5 }}>
                    IRS-Powered Job Matches
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    Discover intelligent job recommendations tailored to your profile
                  </Typography>
                </Box>
              </Box>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  textTransform: 'none',
                  color: '#64748b',
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 3,
                  '&:hover': {
                    bgcolor: 'rgba(0, 0, 0, 0.04)',
                  },
                }}
              >
                Back
              </Button>
            </Box>

            {/* Stats Section */}
            <Grid container spacing={2}>
              {stats.map((stat, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <StatsCard elevation={0}>
                    <Box 
                      sx={{ 
                        width: 48, 
                        height: 48, 
                        borderRadius: 2,
                        background: `${stat.color}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {React.cloneElement(stat.icon, { 
                        sx: { fontSize: 28, color: stat.color } 
                      })}
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {stat.label}
                    </Typography>
                  </StatsCard>
                </Grid>
              ))}
            </Grid>
          </HeaderCard>

          {/* Job Cards Section */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                Top Recommendations
              </Typography>
              <Chip 
                label={`${jobMatches.length} Jobs Found`}
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#ffffff',
                  borderRadius: 2,
                }}
              />
            </Box>

            {jobMatches.map((job) => (
              <JobCard key={job.id}>
                <CardContent sx={{ p: 4 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 3 }}>
                        <Avatar
                          sx={{
                            width: 64,
                            height: 64,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                          }}
                        >
                          {job.companyLogo}
                        </Avatar>
                        
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                            <Typography variant="h5" sx={{ color: '#1e293b', fontWeight: 700 }}>
                              {job.title}
                            </Typography>
                            <MatchChip
                              score={job.matchScore}
                              label={`${job.matchScore}% Match`}
                              icon={<StarIcon />}
                              size="small"
                            />
                          </Box>

                          <Box sx={{ 
                            display: 'flex', 
                            flexWrap: 'wrap', 
                            gap: 2.5, 
                            color: 'text.secondary', 
                            mb: 3,
                          }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                              <BusinessIcon sx={{ fontSize: 20, color: '#667eea' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.company}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                              <LocationOnIcon sx={{ fontSize: 20, color: '#667eea' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.location}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                              <WorkIcon sx={{ fontSize: 20, color: '#667eea' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.salary}
                              </Typography>
                            </Box>
                          </Box>

                          <Box sx={{ mb: 2 }}>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                color: 'text.secondary', 
                                fontWeight: 600,
                                textTransform: 'uppercase',
                                letterSpacing: 0.5,
                                mb: 1,
                                display: 'block',
                              }}
                            >
                              Required Skills
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                              {job.skills.map((skill, idx) => (
                                <SkillChip key={idx} label={skill} size="small" />
                              ))}
                            </Stack>
                          </Box>

                          <Box sx={{ 
                            display: 'inline-flex',
                            px: 2,
                            py: 1,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                            border: '1px solid rgba(102, 126, 234, 0.2)',
                          }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: '#667eea' }}>
                              Experience: {job.experience}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column',
                        gap: 2,
                        height: '100%',
                        justifyContent: 'center',
                      }}>
                        <Button
                          variant="contained"
                          fullWidth
                          size="large"
                          sx={{
                            textTransform: 'none',
                            borderRadius: 3,
                            py: 1.5,
                            fontWeight: 700,
                            fontSize: '1rem',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                            '&:hover': { 
                              background: 'linear-gradient(135deg, #5568d3 0%, #6a3f92 100%)',
                              boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
                              transform: 'translateY(-2px)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          Apply Now
                        </Button>
                        
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Tooltip title={savedJobs.includes(job.id) ? "Remove from saved" : "Save job"}>
                            <IconButton
                              onClick={() => toggleSaveJob(job.id)}
                              sx={{
                                flex: 1,
                                border: '2px solid',
                                borderColor: savedJobs.includes(job.id) ? '#667eea' : '#e2e8f0',
                                borderRadius: 2,
                                color: savedJobs.includes(job.id) ? '#667eea' : '#64748b',
                                '&:hover': {
                                  borderColor: '#667eea',
                                  bgcolor: 'rgba(102, 126, 234, 0.05)',
                                },
                              }}
                            >
                              {savedJobs.includes(job.id) ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Share job">
                            <IconButton
                              sx={{
                                flex: 1,
                                border: '2px solid #e2e8f0',
                                borderRadius: 2,
                                color: '#64748b',
                                '&:hover': {
                                  borderColor: '#667eea',
                                  bgcolor: 'rgba(102, 126, 234, 0.05)',
                                  color: '#667eea',
                                },
                              }}
                            >
                              <ShareIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>

                        {/* Match Score Progress */}
                        <Box sx={{ 
                          p: 2, 
                          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                          borderRadius: 2,
                          border: '1px solid rgba(102, 126, 234, 0.15)',
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748b' }}>
                              Profile Match
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: '#667eea' }}>
                              {job.matchScore}%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={job.matchScore}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: 'rgba(102, 126, 234, 0.15)',
                              '& .MuiLinearProgress-bar': {
                                borderRadius: 4,
                                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                              },
                            }}
                          />
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </JobCard>
            ))}
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Footer Actions */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
              variant="outlined"
              onClick={() => navigate(-1)}
              startIcon={<ArrowBackIcon />}
              sx={{
                textTransform: 'none',
                color: '#64748b',
                borderColor: '#cbd5e1',
                borderRadius: 2,
                fontWeight: 600,
                px: 3,
                py: 1.25,
                '&:hover': {
                  bgcolor: '#f8fafc',
                  borderColor: '#94a3b8',
                },
              }}
            >
              Back to Insights
            </Button>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              Showing {jobMatches.length} of 127 matched jobs
            </Typography>
          </Box>
        </StyledPaper>
      </Container>
    </GradientBackground>
  );
};

export default AIJobMatch;
