// ================================================================
// ACHIEVEMENTS COMPONENT - PERFECTLY ALIGNED & SPACED
// Professional Portfolio Showcase with Precise Layout
// Version: 2.0 - Perfect Alignment & Spacing
// ================================================================

import React, { useState } from 'react';
import { 
  Box, Paper, Button, Card, CardContent, Typography, Avatar, 
  IconButton, Divider, Chip, Container, Dialog, DialogTitle, 
  DialogContent, DialogActions, LinearProgress, Stack
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { alpha } from '@mui/material/styles';
import { 
  WorkspacePremium as CertificateIcon, 
  School as EducationIcon, 
  Add as AddIcon, 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  GitHub as GithubIcon, 
  LinkedIn as LinkedInIcon, 
  Language as WebsiteIcon, 
  Grade as SkillIcon, 
  Timeline as TimelineIcon, 
  VerifiedUser as VerifiedIcon, 
  TrendingUp as TrendingUpIcon, 
  EmojiEvents as TrophyIcon,
  BusinessCenter as WorkIcon,
  Code as CodeIcon
} from '@mui/icons-material';

// ============================================
// DEFAULT DATA
// ============================================
const defaultAchievements = {
  certifications: [
    {
      id: 1,
      name: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2025-08",
      credentialId: "AWS-123456",
      expiryDate: "2028-08",
      skills: ["Cloud Architecture", "AWS Services", "System Design"]
    },
    {
      id: 2,
      name: "React Advanced Developer",
      issuer: "Meta",
      date: "2025-06",
      credentialId: "RAD-789012",
      skills: ["React", "Redux", "React Native"]
    },
    {
      id: 3,
      name: "Google Cloud Professional",
      issuer: "Google Cloud",
      date: "2025-05",
      credentialId: "GCP-345678",
      expiryDate: "2028-05",
      skills: ["GCP", "Cloud Infrastructure", "DevOps"]
    }
  ],
  awards: [
    {
      id: 1,
      title: "Innovation Award",
      organization: "Tech Leaders Summit",
      date: "2025-09",
      description: "Recognized for developing an IRS-powered job matching algorithm that improved placement rates by 45%"
    },
    {
      id: 2,
      title: "Best Team Lead",
      organization: "Company Annual Awards",
      date: "2025-04",
      description: "Led team to successful delivery of major project ahead of schedule and under budget"
    },
    {
      id: 3,
      title: "Employee of the Year",
      organization: "TechCorp International",
      date: "2024-12",
      description: "Outstanding performance and dedication to excellence throughout the year"
    }
  ],
  skills: [
    { name: "React", level: 95, category: "Frontend" },
    { name: "Node.js", level: 88, category: "Backend" },
    { name: "Python", level: 85, category: "Backend" },
    { name: "AWS", level: 82, category: "Cloud" },
    { name: "System Design", level: 80, category: "Architecture" },
    { name: "TypeScript", level: 90, category: "Frontend" },
    { name: "MongoDB", level: 78, category: "Database" },
    { name: "Docker", level: 85, category: "DevOps" },
    { name: "GraphQL", level: 82, category: "API" }
  ],
  projects: [
    {
      id: 1,
      name: "IRS Job Matcher",
      description: "Developed an IRS-powered job matching system with 95% accuracy using machine learning algorithms and natural language processing",
      technologies: ["Python", "TensorFlow", "React", "AWS"],
      link: "https://github.com/username/ai-job-matcher",
      metrics: "95% accuracy, 10K+ users"
    },
    {
      id: 2,
      name: "Smart Portfolio Builder",
      description: "Created a dynamic portfolio generator using React and AI to help professionals showcase their work effectively",
      technologies: ["React", "Node.js", "OpenAI API"],
      link: "https://github.com/username/smart-portfolio",
      metrics: "5K+ portfolios created"
    },
    {
      id: 3,
      name: "Real-time Analytics Dashboard",
      description: "Built a comprehensive analytics platform for tracking job market trends and user engagement metrics",
      technologies: ["React", "D3.js", "WebSocket", "Node.js"],
      link: "https://github.com/username/analytics-dashboard",
      metrics: "50K+ data points/day"
    }
  ],
  highlights: [
    {
      id: 1,
      title: "Experience",
      count: 3,
      description: "Years of leadership",
      icon: WorkIcon,
      color: '#667eea'
    },
    {
      id: 2,
      title: "Projects",
      count: 25,
      description: "Successfully delivered",
      icon: CodeIcon,
      color: '#f093fb'
    },
    {
      id: 3,
      title: "Team Size",
      count: 12,
      description: "Members managed",
      icon: TrendingUpIcon,
      color: '#4facfe'
    },
    {
      id: 4,
      title: "Cost Savings",
      count: "40%",
      description: "Average reduction",
      icon: TrophyIcon,
      color: '#43e97b'
    }
  ]
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
const getSkillLevel = (level) => {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Advanced";
  if (level >= 70) return "Intermediate";
  return "Beginner";
};

const getSkillColor = (level) => {
  if (level >= 90) return "success";
  if (level >= 80) return "primary";
  if (level >= 70) return "warning";
  return "info";
};

const getGradientByLevel = (level) => {
  if (level >= 90) return 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)';
  if (level >= 80) return 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
  if (level >= 70) return 'linear-gradient(90deg, #fa709a 0%, #fee140 100%)';
  return 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)';
};

// ============================================
// MAIN COMPONENT
// ============================================
export default function Achievements() {
  const [achievements, setAchievements] = useState(defaultAchievements);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  const [editItem, setEditItem] = useState(null);

  const handleAdd = (type) => {
    setDialogType(type);
    setEditItem(null);
    setOpenDialog(true);
  };

  const handleEdit = (type, item) => {
    setDialogType(type);
    setEditItem(item);
    setOpenDialog(true);
  };

  const handleDelete = (type, id) => {
    setAchievements(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item.id !== id)
    }));
  };

  const handleClose = () => {
    setOpenDialog(false);
    setEditItem(null);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: { xs: 4, md: 6 }
      }}
    >
      <Container maxWidth="xl">
        {/* ========================================
            HEADER SECTION - Perfectly Centered
        ======================================== */}
        <Paper
          elevation={0}
          sx={{
            mb: { xs: 4, md: 6 },
            p: { xs: 4, md: 6 },
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 4,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
              opacity: 0.4
            }
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '3px solid rgba(255,255,255,0.3)'
                }}
              >
                <TrophyIcon sx={{ fontSize: 40, color: '#fff' }} />
              </Avatar>
            </Box>
            <Typography
              variant="h2"
              gutterBottom
              sx={{
                color: '#fff',
                fontWeight: 800,
                letterSpacing: '-0.5px',
                textShadow: '0 2px 20px rgba(0,0,0,0.1)',
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }
              }}
            >
              Professional Achievements
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(255,255,255,0.95)',
                maxWidth: 700,
                mx: 'auto',
                fontWeight: 400,
                lineHeight: 1.6,
                fontSize: { xs: '1rem', md: '1.25rem' }
              }}
            >
              Showcase your career milestones, technical expertise, and professional accomplishments
            </Typography>
          </Box>
        </Paper>

        {/* ========================================
            HIGHLIGHTS SECTION - 4 Column Grid
        ======================================== */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {achievements.highlights.map((highlight, index) => (
            <Grid xs={12} sm={6} lg={3} key={highlight.id}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 3,
                  background: '#fff',
                  border: '1px solid',
                  borderColor: 'divider',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
                    borderColor: 'primary.main'
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(90deg, ${
                      index === 0 ? '#667eea 0%, #764ba2 100%' :
                      index === 1 ? '#f093fb 0%, #f5576c 100%' :
                      index === 2 ? '#4facfe 0%, #00f2fe 100%' :
                      '#43e97b 0%, #38f9d7 100%'
                    })`
                  }
                }}
              >
                <Box sx={{ mb: 3 }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      background: alpha(highlight.color, 0.15),
                      color: highlight.color
                    }}
                  >
                    {React.createElement(highlight.icon)}
                  </Avatar>
                </Box>
                <Typography
                  variant="h2"
                  sx={{
                    mb: 1,
                    fontWeight: 800,
                    background: `linear-gradient(90deg, ${
                      index === 0 ? '#667eea 0%, #764ba2 100%' :
                      index === 1 ? '#f093fb 0%, #f5576c 100%' :
                      index === 2 ? '#4facfe 0%, #00f2fe 100%' :
                      '#43e97b 0%, #38f9d7 100%'
                    })`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontSize: { xs: '2.5rem', md: '3rem' }
                  }}
                >
                  {highlight.count}
                </Typography>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{ 
                    fontWeight: 700, 
                    color: 'text.primary', 
                    mb: 1,
                    fontSize: { xs: '1rem', md: '1.25rem' }
                  }}
                >
                  {highlight.title}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'text.secondary', 
                    lineHeight: 1.6,
                    mt: 'auto'
                  }}
                >
                  {highlight.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* ========================================
            SKILLS SECTION - 3 Column Grid
        ======================================== */}
        <Paper
          elevation={0}
          sx={{
            mb: 6,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: '#fff',
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 },
            mb: 4 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
              >
                <SkillIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  Technical Skills
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Core competencies and expertise levels
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleAdd('skills')}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                textTransform: 'none',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                '&:hover': {
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
                }
              }}
            >
              Add Skill
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {achievements.skills.map((skill, index) => (
              <Grid xs={12} sm={6} md={4} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: '100%',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    background: 'linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                      transform: 'translateY(-4px)',
                      borderColor: 'primary.main'
                    }
                  }}
                >
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    mb: 2 
                  }}>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 700, 
                        color: 'text.primary',
                        fontSize: { xs: '1rem', md: '1.25rem' }
                      }}
                    >
                      {skill.name}
                    </Typography>
                    <Chip
                      label={getSkillLevel(skill.level)}
                      color={getSkillColor(skill.level)}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        height: 24,
                        minWidth: 80
                      }}
                    />
                  </Box>
                  
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: 'text.secondary',
                      mb: 2,
                      display: 'block'
                    }}
                  >
                    {skill.category}
                  </Typography>
                  
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2,
                    mt: 'auto'
                  }}>
                    <LinearProgress
                      variant="determinate"
                      value={skill.level}
                      sx={{
                        flex: 1,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: alpha('#000', 0.08),
                        '& .MuiLinearProgress-bar': {
                          borderRadius: 5,
                          background: getGradientByLevel(skill.level)
                        }
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        minWidth: 45,
                        textAlign: 'right'
                      }}
                    >
                      {skill.level}%
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ========================================
            CERTIFICATIONS SECTION - 2 Column Grid
        ======================================== */}
        <Paper
          elevation={0}
          sx={{
            mb: 6,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: '#fff',
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 },
            mb: 4 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                }}
              >
                <CertificateIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  Certifications
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Professional credentials and qualifications
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleAdd('certifications')}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                boxShadow: '0 4px 15px rgba(240, 147, 251, 0.3)',
                textTransform: 'none',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                '&:hover': {
                  background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
                  boxShadow: '0 6px 20px rgba(240, 147, 251, 0.4)'
                }
              }}
            >
              Add Certification
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {achievements.certifications.map((cert) => (
              <Grid xs={12} md={6} key={cert.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                      transform: 'translateY(-4px)',
                      borderColor: 'primary.main',
                      '& .action-buttons': {
                        opacity: 1
                      }
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 2 
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, flex: 1 }}>
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            background: alpha('#f093fb', 0.15),
                            color: '#f093fb',
                            flexShrink: 0
                          }}
                        >
                          <VerifiedIcon />
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 700,
                              color: 'text.primary',
                              mb: 0.5,
                              lineHeight: 1.3
                            }}
                          >
                            {cert.name}
                          </Typography>
                          <Typography 
                            variant="subtitle2" 
                            sx={{ 
                              color: 'text.secondary', 
                              fontWeight: 600 
                            }}
                          >
                            {cert.issuer}
                          </Typography>
                        </Box>
                      </Box>
                      <Box
                        className="action-buttons"
                        sx={{
                          display: 'flex',
                          gap: 0.5,
                          opacity: 0,
                          transition: 'opacity 0.3s',
                          flexShrink: 0,
                          ml: 2
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleEdit('certifications', cert)}
                          sx={{
                            bgcolor: alpha('#667eea', 0.1),
                            '&:hover': { bgcolor: alpha('#667eea', 0.2) }
                          }}
                        >
                          <EditIcon fontSize="small" sx={{ color: '#667eea' }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete('certifications', cert.id)}
                          sx={{
                            bgcolor: alpha('#f5576c', 0.1),
                            '&:hover': { bgcolor: alpha('#f5576c', 0.2) }
                          }}
                        >
                          <DeleteIcon fontSize="small" sx={{ color: '#f5576c' }} />
                        </IconButton>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        <strong>Issued:</strong> {cert.date}
                        {cert.expiryDate && (
                          <>
                            {' • '}
                            <strong>Expires:</strong> {cert.expiryDate}
                          </>
                        )}
                      </Typography>
                      <Chip
                        label={`ID: ${cert.credentialId}`}
                        size="small"
                        sx={{
                          mt: 1,
                          bgcolor: alpha('#667eea', 0.1),
                          color: '#667eea',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 24
                        }}
                      />
                    </Box>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 'auto' }}>
                      {cert.skills.map((skill, index) => (
                        <Chip
                          key={index}
                          label={skill}
                          size="small"
                          sx={{
                            bgcolor: alpha('#f093fb', 0.1),
                            color: '#f093fb',
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            border: '1px solid',
                            borderColor: alpha('#f093fb', 0.3),
                            '&:hover': {
                              bgcolor: alpha('#f093fb', 0.2)
                            }
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ========================================
            AWARDS SECTION - 2 Column Grid
        ======================================== */}
        <Paper
          elevation={0}
          sx={{
            mb: 6,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: '#fff',
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 },
            mb: 4 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
                }}
              >
                <TrophyIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  Awards & Recognition
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Honors and accolades received
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleAdd('awards')}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                boxShadow: '0 4px 15px rgba(250, 112, 154, 0.3)',
                textTransform: 'none',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                '&:hover': {
                  background: 'linear-gradient(135deg, #fee140 0%, #fa709a 100%)',
                  boxShadow: '0 6px 20px rgba(250, 112, 154, 0.4)'
                }
              }}
            >
              Add Award
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {achievements.awards.map((award) => (
              <Grid xs={12} md={6} key={award.id}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: '100%',
                    display: 'flex',
                    gap: 2.5,
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                      transform: 'translateY(-4px)',
                      borderColor: 'warning.main',
                      '& .action-buttons': {
                        opacity: 1
                      }
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'linear-gradient(90deg, #fa709a 0%, #fee140 100%)'
                    }
                  }}
                >
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      flexShrink: 0,
                      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                      boxShadow: '0 4px 20px rgba(250, 112, 154, 0.3)'
                    }}
                  >
                    <TrophyIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start', 
                      mb: 1.5 
                    }}>
                      <Box sx={{ flex: 1, minWidth: 0, pr: 2 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            mb: 0.5,
                            lineHeight: 1.3
                          }}
                        >
                          {award.title}
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: 'text.secondary',
                            fontWeight: 600
                          }}
                        >
                          {award.organization}
                        </Typography>
                      </Box>
                      <Box
                        className="action-buttons"
                        sx={{
                          display: 'flex',
                          gap: 0.5,
                          opacity: 0,
                          transition: 'opacity 0.3s',
                          flexShrink: 0
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleEdit('awards', award)}
                          sx={{
                            bgcolor: alpha('#667eea', 0.1),
                            '&:hover': { bgcolor: alpha('#667eea', 0.2) }
                          }}
                        >
                          <EditIcon fontSize="small" sx={{ color: '#667eea' }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete('awards', award.id)}
                          sx={{
                            bgcolor: alpha('#f5576c', 0.1),
                            '&:hover': { bgcolor: alpha('#f5576c', 0.2) }
                          }}
                        >
                          <DeleteIcon fontSize="small" sx={{ color: '#f5576c' }} />
                        </IconButton>
                      </Box>
                    </Box>
                    
                    <Chip
                      label={award.date}
                      size="small"
                      sx={{
                        bgcolor: alpha('#fa709a', 0.1),
                        color: '#fa709a',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        height: 24,
                        mb: 1.5
                      }}
                    />
                    
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.6
                      }}
                    >
                      {award.description}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ========================================
            PROJECTS SECTION - 2 Column Grid
        ======================================== */}
        <Paper
          elevation={0}
          sx={{
            mb: 6,
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: '#fff',
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 },
            mb: 4 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                }}
              >
                <TimelineIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  Key Projects
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Notable work and contributions
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleAdd('projects')}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                boxShadow: '0 4px 15px rgba(79, 172, 254, 0.3)',
                textTransform: 'none',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                '&:hover': {
                  background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
                  boxShadow: '0 6px 20px rgba(79, 172, 254, 0.4)'
                }
              }}
            >
              Add Project
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {achievements.projects.map((project) => (
              <Grid xs={12} md={6} key={project.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                      transform: 'translateY(-4px)',
                      borderColor: 'info.main',
                      '& .action-buttons': {
                        opacity: 1
                      }
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start', 
                      mb: 2 
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 0 }}>
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            background: alpha('#4facfe', 0.15),
                            color: '#4facfe',
                            flexShrink: 0
                          }}
                        >
                          <TimelineIcon />
                        </Avatar>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            lineHeight: 1.3
                          }}
                        >
                          {project.name}
                        </Typography>
                      </Box>
                      <Box
                        className="action-buttons"
                        sx={{
                          display: 'flex',
                          gap: 0.5,
                          opacity: 0,
                          transition: 'opacity 0.3s',
                          flexShrink: 0,
                          ml: 2
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleEdit('projects', project)}
                          sx={{
                            bgcolor: alpha('#667eea', 0.1),
                            '&:hover': { bgcolor: alpha('#667eea', 0.2) }
                          }}
                        >
                          <EditIcon fontSize="small" sx={{ color: '#667eea' }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete('projects', project.id)}
                          sx={{
                            bgcolor: alpha('#f5576c', 0.1),
                            '&:hover': { bgcolor: alpha('#f5576c', 0.2) }
                          }}
                        >
                          <DeleteIcon fontSize="small" sx={{ color: '#f5576c' }} />
                        </IconButton>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.7,
                        mb: 2
                      }}
                    >
                      {project.description}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Chip
                        label={project.metrics}
                        size="small"
                        sx={{
                          bgcolor: alpha('#4facfe', 0.1),
                          color: '#4facfe',
                          fontWeight: 600,
                          fontSize: '0.75rem'
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: 2.5 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'text.secondary',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          mb: 1,
                          display: 'block'
                        }}
                      >
                        Technologies
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {project.technologies.map((tech, index) => (
                          <Chip
                            key={index}
                            label={tech}
                            size="small"
                            sx={{
                              bgcolor: alpha('#4facfe', 0.1),
                              color: '#4facfe',
                              fontWeight: 600,
                              fontSize: '0.75rem',
                              border: '1px solid',
                              borderColor: alpha('#4facfe', 0.3),
                              '&:hover': {
                                bgcolor: alpha('#4facfe', 0.2)
                              }
                            }}
                          />
                        ))}
                      </Box>
                    </Box>

                    <Button
                      variant="outlined"
                      startIcon={<GithubIcon />}
                      href={project.link}
                      target="_blank"
                      fullWidth
                      sx={{
                        mt: 'auto',
                        borderRadius: 2,
                        py: 1,
                        borderColor: alpha('#4facfe', 0.3),
                        color: '#4facfe',
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          borderColor: '#4facfe',
                          bgcolor: alpha('#4facfe', 0.05)
                        }
                      }}
                    >
                      View Project
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ========================================
            ADD/EDIT DIALOG
        ======================================== */}
        <Dialog
          open={openDialog}
          onClose={handleClose}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }
          }}
        >
          <DialogTitle
            sx={{
              pb: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              fontWeight: 700
            }}
          >
            {editItem ? `Edit ${dialogType}` : `Add New ${dialogType}`}
          </DialogTitle>
          <DialogContent sx={{ pt: 3, pb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Dialog content will be implemented based on {dialogType}
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
            <Button
              onClick={handleClose}
              sx={{
                borderRadius: 2,
                px: 3,
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
                }
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}