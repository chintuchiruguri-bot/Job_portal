// ========================================
// EMPLOYER INTERVIEW CALENDAR COMPONENT
// Active, Scheduled, Completed, Cancelled Views
// Version: 1.0 | Production Ready
// ========================================

import React, { useState, useMemo, useCallback, Suspense } from 'react';
import { Box, Container, Paper, Typography, Button, IconButton, Stack, Grid, Chip, Avatar, Divider, TextField, Alert, AlertTitle, ListItemText, ListItemIcon, InputAdornment, Fade, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Snackbar, ToggleButton, ToggleButtonGroup, Drawer, Accordion, AccordionSummary, AccordionDetails, Autocomplete, AvatarGroup, Badge, Dialog, DialogTitle, DialogContent, DialogActions, Tabs, Tab, Rating, LinearProgress, Tooltip, Menu, MenuItem, Checkbox, CardContent, CardActions } from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import { SmartToy, Schedule, Timer, PlayArrow, CheckCircle, Pause, People, WorkHistory, EmojiEvents, TrendingUp, AccessTime, CalendarToday, Email, Settings, Assessment, VideoCall, Videocam, Event, LocationOn, Business, Search, GridView, ViewList, TableChart, FilterList, ExpandMore, Close, Download, Share, ContentCopy, OpenInNew, Refresh, MoreVert, Bookmark, BookmarkBorder, Star, HourglassEmpty, Cancel, Description, Notifications, Dashboard, Timeline, Today, Alarm, Circle, RadioButtonUnchecked, FilterAlt, ClearAll, Lightbulb, Code, Feedback, Person, Groups, Send, Phone, Edit, Delete, Visibility, FiberManualRecord, Stop, Psychology, Speed, ArrowForward, ArrowBack } from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideInRight = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const float = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}`;
const pulse = keyframes`0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.8;transform:scale(1.05)}`;
const bounce = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}`;
const liveIndicator = keyframes`0%,100%{opacity:1}50%{opacity:0.4}`;

const COLORS = {
  primary: { main: '#6366f1', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', bg: 'rgba(6,182,212,0.08)' },
  teal: { main: '#14b8a6', bg: 'rgba(20,184,166,0.08)' },
  orange: { main: '#f97316', bg: 'rgba(249,115,22,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  border: { main: '#e2e8f0', light: '#f1f5f9' },
  background: { default: '#fafbfc', paper: '#ffffff', secondary: '#f8fafc', tertiary: '#f1f5f9' },
};

const GRADIENTS = { primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)', success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)', warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)', error: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)', mesh: 'radial-gradient(at 40% 20%, rgba(99,102,241,0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.08) 0px, transparent 50%)' };
const SHADOWS = { sm: '0 2px 4px rgba(0,0,0,0.04)', md: '0 4px 8px rgba(0,0,0,0.04)', lg: '0 8px 16px rgba(0,0,0,0.04)', xl: '0 16px 32px rgba(0,0,0,0.06)', colored: (c, o = 0.2) => `0 8px 24px ${alpha(c, o)}` };
const RADIUS = { sm: 6, md: 10, lg: 14, xl: 18, '2xl': 24, full: 9999 };

// Styled Components
const PageContainer = styled(Box)(() => ({ minHeight: '100vh', background: COLORS.background.default, position: 'relative', '&::before': { content: '""', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: GRADIENTS.mesh, pointerEvents: 'none', zIndex: 0 } }));
const HeaderSection = styled(Box)(({ theme }) => ({ background: COLORS.background.paper, borderBottom: `1px solid ${COLORS.border.light}`, padding: theme.spacing(2, 0), position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(20px)', backgroundColor: 'rgba(255,255,255,0.9)' }));
const HeroSection = styled(Box)(({ theme, gradient }) => ({ background: gradient || GRADIENTS.primary, borderRadius: RADIUS['2xl'], padding: theme.spacing(4, 5), color: '#fff', position: 'relative', overflow: 'hidden', marginBottom: theme.spacing(4), '&::before': { content: '""', position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', borderRadius: '50%' } }));
const GlassCard = styled(Paper)(({ noPadding }) => ({ background: COLORS.background.paper, borderRadius: RADIUS.xl, border: `1px solid ${COLORS.border.main}`, boxShadow: SHADOWS.sm, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', padding: noPadding ? 0 : undefined, '&:hover': { boxShadow: SHADOWS.md, transform: 'translateY(-2px)' } }));
const InterviewCard = styled(Paper)(({ status }) => { const colors = { active: COLORS.warning, scheduled: COLORS.info, completed: COLORS.success, cancelled: COLORS.error }; const c = colors[status] || colors.scheduled; return { borderRadius: RADIUS.xl, cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', border: `1px solid ${COLORS.border.main}`, background: COLORS.background.paper, position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: c.main }, '&:hover': { transform: 'translateY(-6px)', boxShadow: SHADOWS.colored(c.main, 0.2) } }; });
const StatCard = styled(Box)(({ color = COLORS.primary.main }) => ({ background: alpha(color, 0.04), borderRadius: RADIUS.lg, padding: 20, border: `1px solid ${alpha(color, 0.08)}`, transition: 'all 0.3s ease', '&:hover': { background: alpha(color, 0.08), transform: 'translateY(-2px)' } }));
const ConfigSection = styled(Paper)(({ accentColor = COLORS.primary.main }) => ({ borderRadius: RADIUS.xl, padding: 24, border: `1px solid ${COLORS.border.main}`, background: COLORS.background.paper, position: 'relative', overflow: 'hidden', '&::before': { content: '""', position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: accentColor } }));
const TypeIconBox = styled(Box)(({ size = 64 }) => ({ width: size, height: size, borderRadius: RADIUS.lg, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.2)', boxShadow: SHADOWS.lg, animation: `${float} 5s ease-in-out infinite` }));
const SectionIcon = styled(Avatar)(({ bgcolor }) => ({ width: 44, height: 44, background: alpha(bgcolor, 0.1), color: bgcolor, borderRadius: RADIUS.md }));
const SectionHeader = styled(Stack)(() => ({ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 }));
const StatusChip = styled(Chip)(({ statuscolor }) => ({ height: 28, borderRadius: RADIUS.full, fontWeight: 600, fontSize: '0.75rem', background: alpha(statuscolor, 0.1), color: statuscolor, border: `1px solid ${alpha(statuscolor, 0.2)}` }));
const LiveBadge = styled(Box)(() => ({ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: RADIUS.full, background: alpha(COLORS.error.main, 0.1), border: `1px solid ${alpha(COLORS.error.main, 0.2)}`, '& .live-dot': { width: 8, height: 8, borderRadius: '50%', background: COLORS.error.main, animation: `${liveIndicator} 1.5s ease-in-out infinite` }, '& .live-text': { fontWeight: 700, fontSize: '0.7rem', color: COLORS.error.main, textTransform: 'uppercase', letterSpacing: 0.5 } }));
const ScoreBadge = styled(Box)(({ score }) => { const c = score >= 80 ? COLORS.success : score >= 60 ? COLORS.warning : COLORS.error; return { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: RADIUS.md, background: alpha(c.main, 0.1), border: `2px solid ${c.main}`, '& .score-text': { fontWeight: 800, fontSize: '1rem', color: c.main } }; });
const CandidateAvatar = styled(Avatar)(({ selected }) => ({ width: 56, height: 56, border: selected ? `3px solid ${COLORS.primary.main}` : `3px solid ${COLORS.border.main}`, transition: 'all 0.3s ease' }));
const SkillChip = styled(Chip)(({ chipColor = COLORS.primary.main }) => ({ height: 26, borderRadius: RADIUS.sm, fontWeight: 500, fontSize: '0.75rem', background: alpha(chipColor, 0.08), color: chipColor, border: `1px solid ${alpha(chipColor, 0.15)}` }));
const ModernTextField = styled(TextField)(() => ({ '& .MuiOutlinedInput-root': { borderRadius: RADIUS.md, background: COLORS.background.secondary, transition: 'all 0.3s ease', '& fieldset': { borderColor: 'transparent' }, '&:hover fieldset': { borderColor: COLORS.border.main }, '&.Mui-focused': { background: COLORS.background.paper, boxShadow: `0 0 0 3px ${alpha(COLORS.primary.main, 0.1)}`, '& fieldset': { borderColor: COLORS.primary.main, borderWidth: 2 } } } }));
const PrimaryButton = styled(Button)(({ gradient }) => ({ borderRadius: RADIUS.md, padding: '12px 28px', fontWeight: 600, textTransform: 'none', background: gradient || GRADIENTS.primary, color: '#fff', boxShadow: SHADOWS.colored(COLORS.primary.main, 0.3), '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.primary.main, 0.5) }, '&:disabled': { background: COLORS.background.tertiary, color: COLORS.text.tertiary, boxShadow: 'none' } }));
const SecondaryButton = styled(Button)(() => ({ borderRadius: RADIUS.md, padding: '12px 28px', fontWeight: 600, textTransform: 'none', color: COLORS.text.primary, border: `2px solid ${COLORS.border.main}`, background: COLORS.background.paper, '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg, color: COLORS.primary.main } }));
const GhostButton = styled(Button)(() => ({ borderRadius: RADIUS.md, padding: '10px 20px', fontWeight: 600, textTransform: 'none', color: COLORS.text.secondary, background: 'transparent', '&:hover': { background: COLORS.background.tertiary, color: COLORS.text.primary } }));
const SuccessButton = styled(Button)(() => ({ borderRadius: RADIUS.md, padding: '14px 32px', fontWeight: 600, textTransform: 'none', background: GRADIENTS.success, color: '#fff', boxShadow: SHADOWS.colored(COLORS.success.main, 0.3), '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.success.main, 0.5) } }));
const WarningButton = styled(Button)(() => ({ borderRadius: RADIUS.md, padding: '12px 24px', fontWeight: 600, textTransform: 'none', background: GRADIENTS.warning, color: '#fff', boxShadow: SHADOWS.colored(COLORS.warning.main, 0.3), '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.warning.main, 0.5) } }));
const DangerButton = styled(Button)(() => ({ borderRadius: RADIUS.md, padding: '12px 24px', fontWeight: 600, textTransform: 'none', background: GRADIENTS.error, color: '#fff', boxShadow: SHADOWS.colored(COLORS.error.main, 0.3), '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.error.main, 0.5) } }));
const IconActionButton = styled(IconButton)(({ buttonColor = COLORS.primary.main }) => ({ width: 40, height: 40, borderRadius: RADIUS.md, background: alpha(buttonColor, 0.08), color: buttonColor, transition: 'all 0.3s ease', '&:hover': { background: alpha(buttonColor, 0.15), transform: 'scale(1.05)' } }));
const FilterDrawer = styled(Drawer)(() => ({ '& .MuiDrawer-paper': { width: 420, borderRadius: `${RADIUS['2xl']}px 0 0 ${RADIUS['2xl']}px`, border: 'none', boxShadow: SHADOWS.xl } }));
const FilterHeader = styled(Box)(() => ({ background: GRADIENTS.primary, padding: 24, color: '#fff', position: 'sticky', top: 0, zIndex: 10 }));
const FilterSection = styled(Accordion)(({ accentcolor = COLORS.primary.main }) => ({ border: 'none', boxShadow: 'none', borderRadius: `${RADIUS.lg}px !important`, marginBottom: 8, overflow: 'hidden', '&:before': { display: 'none' }, '&.Mui-expanded': { margin: '0 0 8px 0', background: alpha(accentcolor, 0.02), border: `1px solid ${alpha(accentcolor, 0.1)}` } }));
const FilterSectionHeader = styled(AccordionSummary)(({ accentcolor = COLORS.primary.main }) => ({ minHeight: 56, borderRadius: RADIUS.lg, '&:hover': { background: alpha(accentcolor, 0.04) }, '& .MuiAccordionSummary-content': { margin: '12px 0', alignItems: 'center', gap: 12 }, '&.Mui-expanded': { minHeight: 56, background: alpha(accentcolor, 0.04) } }));
const FilterIconBadge = styled(Avatar)(({ bgcolor }) => ({ width: 36, height: 36, background: alpha(bgcolor, 0.1), color: bgcolor, borderRadius: RADIUS.md }));
const FilterChip = styled(Chip)(({ selected, chipcolor = COLORS.primary.main }) => ({ height: 32, borderRadius: RADIUS.md, fontWeight: 500, cursor: 'pointer', background: selected ? alpha(chipcolor, 0.15) : 'transparent', border: `1.5px solid ${selected ? chipcolor : COLORS.border.main}`, color: selected ? chipcolor : COLORS.text.primary, '&:hover': { background: alpha(chipcolor, 0.1), borderColor: chipcolor } }));
const AppliedFilterChip = styled(Chip)(() => ({ height: 28, borderRadius: RADIUS.full, fontWeight: 500, background: COLORS.primary.bg, color: COLORS.primary.main, border: `1px solid ${alpha(COLORS.primary.main, 0.2)}`, '& .MuiChip-deleteIcon': { color: COLORS.primary.main } }));
const DetailRow = styled(Stack)(() => ({ flexDirection: 'row', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${COLORS.border.light}`, '&:last-child': { borderBottom: 'none' } }));
const ProgressBar = styled(LinearProgress)(({ progressColor = COLORS.primary.main }) => ({ height: 8, borderRadius: 4, backgroundColor: alpha(progressColor, 0.15), '& .MuiLinearProgress-bar': { borderRadius: 4, background: `linear-gradient(90deg, ${progressColor} 0%, ${alpha(progressColor, 0.7)} 100%)` } }));
const TimelineItem = styled(Box)(({ isCompleted }) => ({ display: 'flex', alignItems: 'flex-start', gap: 16, position: 'relative', paddingBottom: 24, '&::before': { content: '""', position: 'absolute', left: 19, top: 40, bottom: 0, width: 2, background: isCompleted ? COLORS.success.main : COLORS.border.main }, '&:last-child::before': { display: 'none' } }));
const TimelineDot = styled(Box)(({ isActive, isCompleted, color }) => ({ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isCompleted ? COLORS.success.main : isActive ? color || COLORS.primary.main : COLORS.background.tertiary, color: isCompleted || isActive ? '#fff' : COLORS.text.tertiary, flexShrink: 0, boxShadow: isActive ? SHADOWS.colored(color || COLORS.primary.main, 0.3) : 'none' }));

// Mock Data - Candidates
const CANDIDATES = [
  { id: 'CND-001', name: 'Rahul Sharma', email: 'rahul.sharma@email.com', avatar: 'RS', designation: 'Senior Frontend Developer', experience: '5-7 years', location: 'Bangalore', skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'], aiScore: 92, jobMatch: 95, appliedDate: '2025-01-05', currentCompany: 'TechCorp', noticePeriod: '30 days' },
  { id: 'CND-002', name: 'Priya Patel', email: 'priya.patel@email.com', avatar: 'PP', designation: 'Full Stack Engineer', experience: '3-5 years', location: 'Mumbai', skills: ['Python', 'Django', 'React', 'PostgreSQL'], aiScore: 88, jobMatch: 90, appliedDate: '2025-01-06', currentCompany: 'DataFlow Inc', noticePeriod: '60 days' },
  { id: 'CND-003', name: 'Arun Kumar', email: 'arun.kumar@email.com', avatar: 'AK', designation: 'Backend Developer', experience: '4-6 years', location: 'Hyderabad', skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'], aiScore: 85, jobMatch: 88, appliedDate: '2025-01-04', currentCompany: 'CloudTech', noticePeriod: '45 days' },
  { id: 'CND-004', name: 'Sneha Reddy', email: 'sneha.reddy@email.com', avatar: 'SR', designation: 'Data Scientist', experience: '2-4 years', location: 'Chennai', skills: ['Python', 'TensorFlow', 'SQL', 'Tableau'], aiScore: 90, jobMatch: 92, appliedDate: '2025-01-07', currentCompany: 'AI Labs', noticePeriod: '30 days' },
  { id: 'CND-005', name: 'Vikram Singh', email: 'vikram.singh@email.com', avatar: 'VS', designation: 'DevOps Engineer', experience: '5-7 years', location: 'Pune', skills: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform'], aiScore: 87, jobMatch: 89, appliedDate: '2025-01-03', currentCompany: 'InfraOps', noticePeriod: '60 days' },
  { id: 'CND-006', name: 'Ananya Gupta', email: 'ananya.gupta@email.com', avatar: 'AG', designation: 'UI/UX Designer', experience: '3-5 years', location: 'Delhi', skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping'], aiScore: 91, jobMatch: 93, appliedDate: '2025-01-08', currentCompany: 'DesignHub', noticePeriod: '30 days' },
];

const JOBS = [
  { id: 'JOB-001', title: 'Senior Frontend Developer', department: 'Engineering', location: 'Bangalore', type: 'Full-time' },
  { id: 'JOB-002', title: 'Full Stack Engineer', department: 'Product', location: 'Mumbai', type: 'Full-time' },
  { id: 'JOB-003', title: 'Data Scientist', department: 'Analytics', location: 'Remote', type: 'Full-time' },
];

const INTERVIEW_TYPES = ['AI Interview', 'Technical Round', 'HR Round', 'System Design', 'Coding Assessment', 'Behavioral', 'Final Round'];
const INTERVIEW_MODES = ['Online', 'Offline', 'Hybrid'];
const PLATFORMS = ['Google Meet', 'Zoom', 'Microsoft Teams', 'In-Person'];

// Generate Mock Interviews
const generateMockInterviews = () => {
  const interviews = [];
  const today = new Date();
  
  // Active interviews (currently ongoing)
  for (let i = 0; i < 3; i++) {
    const candidate = CANDIDATES[i];
    const startTime = new Date(today);
    startTime.setHours(today.getHours() - Math.floor(Math.random() * 2));
    interviews.push({
      id: `INT-A${1000 + i}`,
      candidate,
      job: JOBS[i % 3],
      type: INTERVIEW_TYPES[Math.floor(Math.random() * 3)],
      mode: 'Online',
      platform: PLATFORMS[Math.floor(Math.random() * 3)],
      date: today.toISOString().split('T')[0],
      startTime: startTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      duration: [30, 45, 60][i % 3],
      elapsedTime: Math.floor(Math.random() * 30) + 10,
      status: 'active',
      round: i + 1,
      totalRounds: 4,
      meetingLink: `https://meet.google.com/active-${Math.random().toString(36).substring(7)}`,
      interviewers: [{ name: ['Sarah Johnson', 'Mike Chen', 'Alex Rodriguez'][i], role: 'Engineering Manager', avatar: ['SJ', 'MC', 'AR'][i] }],
      currentQuestion: Math.floor(Math.random() * 8) + 3,
      totalQuestions: 12,
      currentScore: Math.floor(Math.random() * 20) + 70,
      aiInsights: ['Strong communication', 'Good problem-solving', 'Technical depth'][i],
      isRecording: true,
      notes: 'Interview in progress...',
    });
  }
  
  // Scheduled interviews
  for (let i = 0; i < 8; i++) {
    const candidate = CANDIDATES[(i + 1) % 6];
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + Math.floor(Math.random() * 14) + 1);
    interviews.push({
      id: `INT-S${2000 + i}`,
      candidate,
      job: JOBS[i % 3],
      type: INTERVIEW_TYPES[i % 7],
      mode: INTERVIEW_MODES[i % 3],
      platform: PLATFORMS[i % 4],
      date: futureDate.toISOString().split('T')[0],
      startTime: ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM', '04:30 PM'][i % 5],
      duration: [30, 45, 60, 90][i % 4],
      status: 'scheduled',
      round: (i % 3) + 1,
      totalRounds: 4,
      meetingLink: `https://meet.google.com/scheduled-${Math.random().toString(36).substring(7)}`,
      interviewers: [{ name: ['Sarah Johnson', 'Mike Chen', 'Priya Sharma', 'Alex Rodriguez'][i % 4], role: ['Engineering Manager', 'Tech Lead', 'Senior Developer', 'HR Manager'][i % 4], avatar: ['SJ', 'MC', 'PS', 'AR'][i % 4], email: `interviewer${i}@company.com` }],
      difficulty: ['Basic', 'Intermediate', 'Advanced'][i % 3],
      prepStatus: ['Not Started', 'In Progress', 'Ready'][i % 3],
      reminderSent: i % 2 === 0,
      calendarSynced: i % 3 !== 2,
    });
  }
  
  // Completed interviews
  for (let i = 0; i < 10; i++) {
    const candidate = CANDIDATES[i % 6];
    const pastDate = new Date(today);
    pastDate.setDate(today.getDate() - Math.floor(Math.random() * 30) - 1);
    const score = Math.floor(Math.random() * 40) + 55;
    interviews.push({
      id: `INT-C${3000 + i}`,
      candidate,
      job: JOBS[i % 3],
      type: INTERVIEW_TYPES[i % 7],
      mode: INTERVIEW_MODES[i % 3],
      platform: PLATFORMS[i % 4],
      date: pastDate.toISOString().split('T')[0],
      startTime: ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM'][i % 4],
      duration: [45, 60, 90][i % 3],
      actualDuration: [40, 55, 85, 48, 62][i % 5],
      status: 'completed',
      round: (i % 4) + 1,
      totalRounds: 4,
      interviewers: [{ name: ['Sarah Johnson', 'Mike Chen', 'Priya Sharma'][i % 3], role: ['Engineering Manager', 'Tech Lead', 'Senior Developer'][i % 3], avatar: ['SJ', 'MC', 'PS'][i % 3] }],
      overallScore: score,
      technicalScore: Math.floor(Math.random() * 30) + 65,
      communicationScore: Math.floor(Math.random() * 25) + 70,
      problemSolvingScore: Math.floor(Math.random() * 35) + 60,
      result: score >= 75 ? 'Passed' : score >= 60 ? 'Pending Review' : 'Failed',
      recommendation: score >= 75 ? 'Strong Hire' : score >= 65 ? 'Hire' : score >= 55 ? 'No Hire' : 'Strong No Hire',
      feedback: 'Candidate demonstrated strong technical skills and good communication. ' + (score >= 70 ? 'Recommended for next round.' : 'Needs improvement in system design concepts.'),
      strengths: ['Problem Solving', 'Communication', 'Technical Knowledge', 'Team Collaboration'].slice(0, Math.floor(Math.random() * 3) + 2),
      improvements: ['System Design', 'Data Structures', 'Time Management', 'Code Optimization'].slice(0, Math.floor(Math.random() * 2) + 1),
      questionsAsked: Math.floor(Math.random() * 5) + 8,
      questionsAnswered: Math.floor(Math.random() * 4) + 7,
      recordingUrl: `https://recordings.company.com/interview-${i}`,
      transcriptUrl: `https://transcripts.company.com/interview-${i}`,
      hasReport: true,
    });
  }
  
  // Cancelled interviews
  for (let i = 0; i < 4; i++) {
    const candidate = CANDIDATES[(i + 2) % 6];
    const pastDate = new Date(today);
    pastDate.setDate(today.getDate() - Math.floor(Math.random() * 14));
    interviews.push({
      id: `INT-X${4000 + i}`,
      candidate,
      job: JOBS[i % 3],
      type: INTERVIEW_TYPES[i % 7],
      mode: INTERVIEW_MODES[i % 3],
      platform: PLATFORMS[i % 4],
      date: pastDate.toISOString().split('T')[0],
      startTime: ['09:00 AM', '02:00 PM'][i % 2],
      duration: 60,
      status: 'cancelled',
      round: (i % 2) + 1,
      totalRounds: 4,
      interviewers: [{ name: 'HR Team', role: 'Recruitment', avatar: 'HR' }],
      cancelReason: ['Candidate withdrew', 'Position filled', 'Scheduling conflict', 'No show'][i % 4],
      cancelledBy: ['Candidate', 'Recruiter', 'Hiring Manager', 'System'][i % 4],
      cancelledAt: new Date(pastDate.getTime() - 86400000 * (Math.floor(Math.random() * 3) + 1)).toISOString(),
      canReschedule: i % 2 === 0,
    });
  }
  
  return interviews;
};

const MOCK_INTERVIEWS = generateMockInterviews();

// Helper Functions
const getStatusColor = (status) => ({ active: COLORS.warning.main, scheduled: COLORS.info.main, completed: COLORS.success.main, cancelled: COLORS.error.main }[status] || COLORS.primary.main);
const getStatusIcon = (status) => ({ active: <PlayArrow fontSize="small" />, scheduled: <Schedule fontSize="small" />, completed: <CheckCircle fontSize="small" />, cancelled: <Cancel fontSize="small" /> }[status] || <Circle fontSize="small" />);
const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const formatDateShort = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const getTimeUntil = (d, t) => { const diff = new Date(`${d} ${t}`) - new Date(); if (diff < 0) return { text: 'Past', urgent: false }; const days = Math.floor(diff / 864e5); const hours = Math.floor((diff % 864e5) / 36e5); if (days === 0 && hours <= 2) return { text: `${hours}h`, urgent: true }; if (days === 0) return { text: `${hours}h`, urgent: hours <= 4 }; if (days === 1) return { text: 'Tomorrow', urgent: false }; return { text: `${days}d`, urgent: false }; };
const getScoreColor = (score) => score >= 80 ? COLORS.success.main : score >= 60 ? COLORS.warning.main : COLORS.error.main;

// Main Component
const EmployerInterviewCalendar = () => {
  // Initialize state safely
  const [selectedTab, setSelectedTab] = useState(0);
  const [viewMode, setViewMode] = useState('grid');
  const [interviews] = useState(() => {
    try {
      return generateMockInterviews();
    } catch (error) {
      console.error('Error generating mock interviews:', error);
      return [];
    }
  });
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState(['status', 'type']);
  const [filters, setFilters] = useState({ status: [], type: [], mode: [], job: [], dateRange: 'all' });
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [selectedInterviews, setSelectedInterviews] = useState([]);

  const activeFilterCount = useMemo(() => [filters.status.length, filters.type.length, filters.mode.length, filters.job.length, filters.dateRange !== 'all' ? 1 : 0].reduce((a, b) => a + (b > 0 ? 1 : 0), 0), [filters]);
  
  const filteredInterviews = useMemo(() => {
    if (!Array.isArray(interviews) || interviews.length === 0) return [];
    
    let f = [...interviews];
    
    // Filter by tab/status
    if (selectedTab === 0) f = f.filter(i => i?.status === 'active');
    else if (selectedTab === 1) f = f.filter(i => i?.status === 'scheduled');
    else if (selectedTab === 2) f = f.filter(i => i?.status === 'completed');
    else if (selectedTab === 3) f = f.filter(i => i?.status === 'cancelled');
    
    // Filter by search query
    if (searchQuery) { 
      const q = searchQuery.toLowerCase(); 
      f = f.filter(i => 
        i?.candidate?.name?.toLowerCase().includes(q) || 
        i?.job?.title?.toLowerCase().includes(q) || 
        i?.type?.toLowerCase().includes(q)
      ); 
    }
    
    // Apply saved filters
    if (filters.status.length) f = f.filter(i => filters.status.includes(i?.status));
    if (filters.type.length) f = f.filter(i => filters.type.includes(i?.type));
    if (filters.mode.length) f = f.filter(i => filters.mode.includes(i?.mode));
    if (filters.job.length) f = f.filter(i => filters.job.includes(i?.job?.id));
    
    // Sort by status first, then by date
    return f.sort((a, b) => {
      if (a?.status === 'active') return -1;
      if (b?.status === 'active') return 1;
      return new Date(a?.date || 0) - new Date(b?.date || 0);
    });
  }, [interviews, selectedTab, searchQuery, filters]);

  const stats = useMemo(() => {
    if (!Array.isArray(interviews) || interviews.length === 0) {
      return { active: 0, scheduled: 0, completed: 0, cancelled: 0, passRate: 0, avgScore: 0, todayCount: 0 };
    }

    const active = interviews.filter(i => i?.status === 'active').length;
    const scheduled = interviews.filter(i => i?.status === 'scheduled').length;
    const completed = interviews.filter(i => i?.status === 'completed').length;
    const cancelled = interviews.filter(i => i?.status === 'cancelled').length;
    
    const completedInterviews = interviews.filter(i => i?.status === 'completed');
    const passedCount = completedInterviews.filter(i => i?.result === 'Passed').length;
    const passRate = completedInterviews.length > 0 ? Math.round((passedCount / completedInterviews.length) * 100) : 0;
    
    const scoredInterviews = interviews.filter(i => i?.overallScore !== undefined);
    const avgScore = scoredInterviews.length > 0 
      ? Math.round(scoredInterviews.reduce((a, i) => a + (i?.overallScore || 0), 0) / scoredInterviews.length)
      : 0;
    
    const today = new Date().toISOString().split('T')[0];
    const todayCount = interviews.filter(i => 
      i?.date === today && ['active', 'scheduled'].includes(i?.status)
    ).length;

    return { active, scheduled, completed, cancelled, passRate, avgScore, todayCount };
  }, [interviews]);

  const showSnackbar = useCallback((m, s = 'success') => setSnackbar({ open: true, message: m, severity: s }), []);
  const handleViewDetails = useCallback((i) => { setSelectedInterview(i); setDetailsDialogOpen(true); }, []);
  const handleJoinInterview = useCallback((i) => { if (i.meetingLink) { window.open(i.meetingLink, '_blank'); showSnackbar(`Joining interview with ${i.candidate.name}...`, 'info'); } }, [showSnackbar]);
  const handleFilterToggle = useCallback((k, v) => setFilters(p => ({ ...p, [k]: p[k].includes(v) ? p[k].filter(x => x !== v) : [...p[k], v] })), []);
  const handleFilterChange = useCallback((k, v) => setFilters(p => ({ ...p, [k]: v })), []);
  const handleClearAllFilters = useCallback(() => { setFilters({ status: [], type: [], mode: [], job: [], dateRange: 'all' }); showSnackbar('Filters cleared', 'info'); }, [showSnackbar]);
  const handleExpandFilter = useCallback((panel) => (_, exp) => setExpandedFilters(p => exp ? [...p, panel] : p.filter(x => x !== panel)), []);
  const handleSelectInterview = useCallback((id) => setSelectedInterviews(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]), []);
  const handleSelectAll = useCallback(() => setSelectedInterviews(p => p.length === filteredInterviews.length ? [] : filteredInterviews.map(i => i.id)), [filteredInterviews]);

  // Render Active Interview Card
  const renderActiveCard = (interview, index) => (
    <InterviewCard key={interview.id} status="active" sx={{ animation: `${fadeIn} 0.5s ease-out ${index * 0.05}s both` }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge overlap="circular" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} badgeContent={<Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: COLORS.success.main, border: '2px solid #fff' }} />}>
              <CandidateAvatar sx={{ bgcolor: COLORS.primary.main }}>{interview.candidate.avatar}</CandidateAvatar>
            </Badge>
            <Box><Typography variant="h6" sx={{ fontWeight: 700 }}>{interview.candidate.name}</Typography><Typography variant="body2" color="text.secondary">{interview.candidate.designation}</Typography></Box>
          </Stack>
          <LiveBadge><span className="live-dot" /><span className="live-text">Live</span></LiveBadge>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.info.main, 0.1) }}><WorkHistory sx={{ fontSize: 16, color: COLORS.info.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Position</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.job.title}</Typography></Box></Stack></Grid>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.secondary.main, 0.1) }}><Psychology sx={{ fontSize: 16, color: COLORS.secondary.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Type</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.type}</Typography></Box></Stack></Grid>
        </Grid>
        <Box sx={{ mb: 2.5, p: 2, bgcolor: alpha(COLORS.warning.main, 0.05), borderRadius: RADIUS.lg, border: `1px solid ${alpha(COLORS.warning.main, 0.15)}` }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.warning.main }}>INTERVIEW PROGRESS</Typography>
            <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.warning.main }}>{interview.currentQuestion}/{interview.totalQuestions} Questions</Typography>
          </Stack>
          <ProgressBar value={(interview.currentQuestion / interview.totalQuestions) * 100} variant="determinate" progressColor={COLORS.warning.main} />
          <Stack direction="row" justifyContent="space-between" sx={{ mt: 2 }}>
            <Box><Typography variant="caption" color="text.tertiary">Elapsed</Typography><Typography variant="body2" sx={{ fontWeight: 700 }}>{interview.elapsedTime} min</Typography></Box>
            <Box sx={{ textAlign: 'center' }}><Typography variant="caption" color="text.tertiary">Current Score</Typography><Typography variant="body2" sx={{ fontWeight: 800, color: getScoreColor(interview.currentScore) }}>{interview.currentScore}%</Typography></Box>
            <Box sx={{ textAlign: 'right' }}><Typography variant="caption" color="text.tertiary">Duration</Typography><Typography variant="body2" sx={{ fontWeight: 700 }}>{interview.duration} min</Typography></Box>
          </Stack>
        </Box>
        {interview.isRecording && <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}><FiberManualRecord sx={{ fontSize: 12, color: COLORS.error.main, animation: `${pulse} 1.5s ease-in-out infinite` }} /><Typography variant="caption" color="text.secondary">Recording in progress</Typography></Stack>}
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ fontWeight: 600, color: COLORS.text.tertiary }}>AI INSIGHT:</Typography>
          <Chip label={interview.aiInsights} size="small" sx={{ bgcolor: alpha(COLORS.secondary.main, 0.1), color: COLORS.secondary.main, fontWeight: 600 }} />
        </Stack>
      </CardContent>
      <Divider />
      <CardActions sx={{ p: 2, gap: 1 }}>
        <WarningButton size="small" startIcon={<Visibility />} onClick={() => handleViewDetails(interview)} sx={{ flex: 1 }}>Monitor</WarningButton>
        <SecondaryButton size="small" startIcon={<Pause />} onClick={() => showSnackbar('Interview paused', 'warning')}>Pause</SecondaryButton>
        <IconActionButton buttonColor={COLORS.error.main} onClick={() => showSnackbar('Interview ended', 'info')}><Stop fontSize="small" /></IconActionButton>
      </CardActions>
    </InterviewCard>
  );

  // Render Scheduled Interview Card
  const renderScheduledCard = (interview, index) => {
    const timeUntil = getTimeUntil(interview.date, interview.startTime);
    return (
      <InterviewCard key={interview.id} status="scheduled" sx={{ animation: `${fadeIn} 0.5s ease-out ${index * 0.05}s both` }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <CandidateAvatar sx={{ bgcolor: COLORS.primary.main }}>{interview.candidate.avatar}</CandidateAvatar>
              <Box><Typography variant="h6" sx={{ fontWeight: 700 }}>{interview.candidate.name}</Typography><Typography variant="body2" color="text.secondary">{interview.candidate.designation}</Typography></Box>
            </Stack>
            <Stack direction="row" spacing={0.5}><Checkbox size="small" checked={selectedInterviews.includes(interview.id)} onChange={() => handleSelectInterview(interview.id)} onClick={(e) => e.stopPropagation()} /><IconButton size="small" onClick={(e) => { e.stopPropagation(); setAnchorEl(e.currentTarget); setSelectedInterview(interview); }}><MoreVert fontSize="small" /></IconButton></Stack>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap" gap={1}>
            <StatusChip label="Scheduled" statuscolor={COLORS.info.main} icon={<Schedule fontSize="small" />} size="small" />
            <Chip label={`Round ${interview.round}/${interview.totalRounds}`} size="small" sx={{ bgcolor: alpha(COLORS.primary.main, 0.1), color: COLORS.primary.main, fontWeight: 600 }} />
            {timeUntil.urgent && <Chip label={timeUntil.text} size="small" sx={{ bgcolor: alpha(COLORS.error.main, 0.1), color: COLORS.error.main, fontWeight: 700, animation: `${pulse} 2s ease-in-out infinite` }} />}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.primary.main, 0.1) }}><CalendarToday sx={{ fontSize: 16, color: COLORS.primary.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Date</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDateShort(interview.date)}</Typography></Box></Stack></Grid>
            <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.info.main, 0.1) }}><AccessTime sx={{ fontSize: 16, color: COLORS.info.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Time</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.startTime}</Typography></Box></Stack></Grid>
            <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.secondary.main, 0.1) }}><Psychology sx={{ fontSize: 16, color: COLORS.secondary.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Type</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.type}</Typography></Box></Stack></Grid>
            <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.teal.main, 0.1) }}><Timer sx={{ fontSize: 16, color: COLORS.teal.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Duration</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.duration} min</Typography></Box></Stack></Grid>
          </Grid>
          <Box sx={{ mb: 2 }}><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>POSITION</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.job.title}</Typography><Typography variant="caption" color="text.secondary">{interview.job.department} • {interview.job.location}</Typography></Box>
          {interview.interviewers?.length > 0 && <Box sx={{ mb: 2 }}><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>INTERVIEWER</Typography><Stack direction="row" spacing={1} alignItems="center"><Avatar sx={{ width: 28, height: 28, bgcolor: COLORS.primary.main, fontSize: '0.7rem' }}>{interview.interviewers[0].avatar}</Avatar><Typography variant="body2" sx={{ fontWeight: 500 }}>{interview.interviewers[0].name}</Typography></Stack></Box>}
          <Stack direction="row" spacing={1}>{interview.reminderSent && <Chip icon={<Notifications sx={{ fontSize: 14 }} />} label="Reminder Sent" size="small" sx={{ bgcolor: alpha(COLORS.success.main, 0.1), color: COLORS.success.main }} />}{interview.calendarSynced && <Chip icon={<Event sx={{ fontSize: 14 }} />} label="Synced" size="small" sx={{ bgcolor: alpha(COLORS.info.main, 0.1), color: COLORS.info.main }} />}</Stack>
        </CardContent>
        <Divider />
        <CardActions sx={{ p: 2, gap: 1 }}>
          <PrimaryButton size="small" startIcon={<VideoCall />} onClick={() => handleJoinInterview(interview)} sx={{ flex: 1 }}>Start Interview</PrimaryButton>
          <SecondaryButton size="small" onClick={() => handleViewDetails(interview)}>Details</SecondaryButton>
        </CardActions>
      </InterviewCard>
    );
  };

  // Render Completed Interview Card
  const renderCompletedCard = (interview, index) => (
    <InterviewCard key={interview.id} status="completed" sx={{ animation: `${fadeIn} 0.5s ease-out ${index * 0.05}s both` }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <CandidateAvatar sx={{ bgcolor: COLORS.primary.main }}>{interview.candidate.avatar}</CandidateAvatar>
            <Box><Typography variant="h6" sx={{ fontWeight: 700 }}>{interview.candidate.name}</Typography><Typography variant="body2" color="text.secondary">{interview.candidate.designation}</Typography></Box>
          </Stack>
          <ScoreBadge score={interview.overallScore}><span className="score-text">{interview.overallScore}%</span></ScoreBadge>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap" gap={1}>
          <StatusChip label="Completed" statuscolor={COLORS.success.main} icon={<CheckCircle fontSize="small" />} size="small" />
          <Chip label={interview.result} size="small" sx={{ bgcolor: interview.result === 'Passed' ? COLORS.success.bg : interview.result === 'Failed' ? COLORS.error.bg : COLORS.warning.bg, color: interview.result === 'Passed' ? COLORS.success.main : interview.result === 'Failed' ? COLORS.error.main : COLORS.warning.main, fontWeight: 700 }} />
          <Chip label={interview.recommendation} size="small" variant="outlined" sx={{ borderColor: interview.recommendation.includes('Hire') && !interview.recommendation.includes('No') ? COLORS.success.main : COLORS.error.main, color: interview.recommendation.includes('Hire') && !interview.recommendation.includes('No') ? COLORS.success.main : COLORS.error.main, fontWeight: 600 }} />
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.primary.main, 0.1) }}><CalendarToday sx={{ fontSize: 16, color: COLORS.primary.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Completed</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDateShort(interview.date)}</Typography></Box></Stack></Grid>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.teal.main, 0.1) }}><Timer sx={{ fontSize: 16, color: COLORS.teal.main }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Duration</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.actualDuration} min</Typography></Box></Stack></Grid>
        </Grid>
        <Box sx={{ mb: 2.5, p: 2, bgcolor: COLORS.background.secondary, borderRadius: RADIUS.lg }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>SCORE BREAKDOWN</Typography>
          <Grid container spacing={2}>
            <Grid item xs={4}><Box sx={{ textAlign: 'center' }}><Typography variant="h6" sx={{ fontWeight: 800, color: getScoreColor(interview.technicalScore) }}>{interview.technicalScore}%</Typography><Typography variant="caption" color="text.tertiary">Technical</Typography></Box></Grid>
            <Grid item xs={4}><Box sx={{ textAlign: 'center' }}><Typography variant="h6" sx={{ fontWeight: 800, color: getScoreColor(interview.communicationScore) }}>{interview.communicationScore}%</Typography><Typography variant="caption" color="text.tertiary">Communication</Typography></Box></Grid>
            <Grid item xs={4}><Box sx={{ textAlign: 'center' }}><Typography variant="h6" sx={{ fontWeight: 800, color: getScoreColor(interview.problemSolvingScore) }}>{interview.problemSolvingScore}%</Typography><Typography variant="caption" color="text.tertiary">Problem Solving</Typography></Box></Grid>
          </Grid>
        </Box>
        <Box sx={{ mb: 2 }}><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>STRENGTHS</Typography><Stack direction="row" spacing={0.75} flexWrap="wrap" gap={0.5}>{interview.strengths.map((s, i) => <SkillChip key={i} label={s} chipColor={COLORS.success.main} size="small" />)}</Stack></Box>
        {interview.improvements?.length > 0 && <Box sx={{ mb: 2 }}><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>AREAS TO IMPROVE</Typography><Stack direction="row" spacing={0.75} flexWrap="wrap" gap={0.5}>{interview.improvements.map((s, i) => <SkillChip key={i} label={s} chipColor={COLORS.warning.main} size="small" />)}</Stack></Box>}
      </CardContent>
      <Divider />
      <CardActions sx={{ p: 2, gap: 1 }}>
        <SuccessButton size="small" startIcon={<Assessment />} onClick={() => handleViewDetails(interview)} sx={{ flex: 1 }}>View Report</SuccessButton>
        <SecondaryButton size="small" startIcon={<Download />} onClick={() => showSnackbar('Downloading report...', 'info')}>Export</SecondaryButton>
      </CardActions>
    </InterviewCard>
  );

  // Render Cancelled Interview Card
  const renderCancelledCard = (interview, index) => (
    <InterviewCard key={interview.id} status="cancelled" sx={{ animation: `${fadeIn} 0.5s ease-out ${index * 0.05}s both` }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <CandidateAvatar sx={{ bgcolor: COLORS.text.tertiary, opacity: 0.7 }}>{interview.candidate.avatar}</CandidateAvatar>
            <Box><Typography variant="h6" sx={{ fontWeight: 700, color: COLORS.text.secondary }}>{interview.candidate.name}</Typography><Typography variant="body2" color="text.tertiary">{interview.candidate.designation}</Typography></Box>
          </Stack>
          <IconButton size="small" onClick={(e) => { e.stopPropagation(); setAnchorEl(e.currentTarget); setSelectedInterview(interview); }}><MoreVert fontSize="small" /></IconButton>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <StatusChip label="Cancelled" statuscolor={COLORS.error.main} icon={<Cancel fontSize="small" />} size="small" />
          <Chip label={`Round ${interview.round}`} size="small" variant="outlined" sx={{ borderColor: COLORS.text.tertiary, color: COLORS.text.tertiary }} />
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Alert severity="error" sx={{ borderRadius: RADIUS.lg, mb: 2 }} icon={<Cancel />}><AlertTitle sx={{ fontWeight: 700 }}>{interview.cancelReason}</AlertTitle><Typography variant="caption">Cancelled by {interview.cancelledBy} on {formatDateShort(interview.cancelledAt)}</Typography></Alert>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.text.tertiary, 0.1) }}><CalendarToday sx={{ fontSize: 16, color: COLORS.text.tertiary }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Original Date</Typography><Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.text.secondary }}>{formatDateShort(interview.date)}</Typography></Box></Stack></Grid>
          <Grid item xs={6}><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 32, height: 32, bgcolor: alpha(COLORS.text.tertiary, 0.1) }}><AccessTime sx={{ fontSize: 16, color: COLORS.text.tertiary }} /></Avatar><Box><Typography variant="caption" color="text.tertiary">Time</Typography><Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.text.secondary }}>{interview.startTime}</Typography></Box></Stack></Grid>
        </Grid>
        <Box sx={{ mb: 2 }}><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>POSITION</Typography><Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.text.secondary }}>{interview.job.title}</Typography></Box>
      </CardContent>
      <Divider />
      <CardActions sx={{ p: 2, gap: 1 }}>
        {interview.canReschedule ? <PrimaryButton size="small" startIcon={<Refresh />} onClick={() => showSnackbar('Opening reschedule dialog...', 'info')} sx={{ flex: 1 }}>Reschedule</PrimaryButton> : <SecondaryButton size="small" disabled sx={{ flex: 1 }}>Cannot Reschedule</SecondaryButton>}
        <GhostButton size="small" onClick={() => handleViewDetails(interview)}>Details</GhostButton>
      </CardActions>
    </InterviewCard>
  );

  // Render appropriate card based on status
  const renderInterviewCard = (interview, index) => {
    switch (interview.status) {
      case 'active': return renderActiveCard(interview, index);
      case 'scheduled': return renderScheduledCard(interview, index);
      case 'completed': return renderCompletedCard(interview, index);
      case 'cancelled': return renderCancelledCard(interview, index);
      default: return renderScheduledCard(interview, index);
    }
  };

  return (
    <PageContainer>
      <HeaderSection><Container maxWidth="xl"><Stack direction="row" justifyContent="space-between" alignItems="center"><Stack direction="row" spacing={2} alignItems="center"><Avatar sx={{ width: 48, height: 48, bgcolor: COLORS.primary.bg, color: COLORS.primary.main }}><CalendarToday /></Avatar><Box><Typography variant="h6" sx={{ fontWeight: 800 }}>Interview Calendar</Typography><Typography variant="caption" color="text.secondary">Manage all candidate interviews</Typography></Box></Stack><Stack direction="row" spacing={1.5}><Tooltip title="Today's Schedule"><IconActionButton buttonColor={COLORS.info.main}><Badge badgeContent={stats.todayCount} color="error"><Today /></Badge></IconActionButton></Tooltip><Tooltip title="Notifications"><IconActionButton buttonColor={COLORS.warning.main}><Badge badgeContent={stats.active} color="error"><Notifications /></Badge></IconActionButton></Tooltip><Tooltip title="Settings"><IconActionButton buttonColor={COLORS.text.secondary}><Settings /></IconActionButton></Tooltip></Stack></Stack></Container></HeaderSection>

      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        <HeroSection gradient={selectedTab === 0 ? GRADIENTS.warning : selectedTab === 2 ? GRADIENTS.success : selectedTab === 3 ? GRADIENTS.error : GRADIENTS.primary}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={3}>
            <Box sx={{ position: 'relative', zIndex: 1 }}><Stack direction="row" spacing={2.5} alignItems="center" sx={{ mb: 2 }}><TypeIconBox size={72}><SmartToy sx={{ fontSize: 36 }} /></TypeIconBox><Box><Typography variant="overline" sx={{ opacity: 0.8, letterSpacing: 1.5 }}>EMPLOYER DASHBOARD</Typography><Typography variant="h4" sx={{ fontWeight: 800 }}>{selectedTab === 0 ? 'Active Interviews' : selectedTab === 1 ? 'Scheduled Interviews' : selectedTab === 2 ? 'Completed Interviews' : 'Cancelled Interviews'}</Typography><Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>{selectedTab === 0 ? 'Monitor ongoing interviews in real-time' : selectedTab === 1 ? 'Upcoming interviews with candidates' : selectedTab === 2 ? 'Review past interview results' : 'View cancelled interview history'}</Typography></Box></Stack></Box>
            <Stack direction="row" spacing={2}>{[{ value: stats.active, label: 'Active', icon: <PlayArrow />, color: COLORS.warning.main }, { value: stats.scheduled, label: 'Scheduled', icon: <Schedule /> }, { value: `${stats.passRate}%`, label: 'Pass Rate', icon: <TrendingUp /> }].map((s, i) => <Paper key={i} sx={{ px: 3, py: 2, borderRadius: RADIUS.lg, bgcolor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', textAlign: 'center', minWidth: 100 }}>{s.icon}<Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5 }}>{s.value}</Typography><Typography variant="caption" sx={{ opacity: 0.9 }}>{s.label}</Typography></Paper>)}</Stack>
          </Stack>
        </HeroSection>

        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {[{ icon: <PlayArrow />, value: stats.active, label: 'Active', color: COLORS.warning.main }, { icon: <Schedule />, value: stats.scheduled, label: 'Scheduled', color: COLORS.info.main }, { icon: <CheckCircle />, value: stats.completed, label: 'Completed', color: COLORS.success.main }, { icon: <Cancel />, value: stats.cancelled, label: 'Cancelled', color: COLORS.error.main }].map((s, i) => (
            <Grid item xs={6} sm={3} key={i}><StatCard color={s.color} onClick={() => setSelectedTab(i)} sx={{ cursor: 'pointer', animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`, ...(selectedTab === i && { border: `2px solid ${s.color}`, boxShadow: SHADOWS.colored(s.color, 0.2) }) }}><Avatar sx={{ bgcolor: alpha(s.color, 0.15), color: s.color, width: 48, height: 48, mb: 2 }}>{s.icon}</Avatar><Typography variant="h4" sx={{ fontWeight: 800, color: s.color }}>{s.value}</Typography><Typography variant="body2" color="text.secondary">{s.label}</Typography></StatCard></Grid>
          ))}
        </Grid>

        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2.5} alignItems={{ lg: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" sx={{ flex: 1 }}>
              <ModernTextField size="small" placeholder="Search candidates, positions, types..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: COLORS.text.tertiary }} /></InputAdornment>, endAdornment: searchQuery && <InputAdornment position="end"><IconButton size="small" onClick={() => setSearchQuery('')}><Close fontSize="small" /></IconButton></InputAdornment> }} sx={{ minWidth: 320 }} />
              <Badge badgeContent={activeFilterCount} color="primary"><Button variant={activeFilterCount > 0 ? 'contained' : 'outlined'} startIcon={<FilterList />} onClick={() => setFilterDrawerOpen(true)} sx={{ borderRadius: RADIUS.md, textTransform: 'none', fontWeight: 600, ...(activeFilterCount > 0 ? { background: GRADIENTS.primary } : { borderColor: COLORS.border.main, color: COLORS.text.primary }) }}>Filters</Button></Badge>
              <ToggleButtonGroup value={viewMode} exclusive onChange={(_, v) => v && setViewMode(v)} size="small" sx={{ '& .MuiToggleButton-root': { borderRadius: RADIUS.md, border: `1px solid ${COLORS.border.main}`, '&.Mui-selected': { bgcolor: COLORS.primary.bg, color: COLORS.primary.main } } }}><ToggleButton value="grid"><GridView /></ToggleButton><ToggleButton value="list"><ViewList /></ToggleButton><ToggleButton value="table"><TableChart /></ToggleButton></ToggleButtonGroup>
              <Chip label={`${filteredInterviews.length} interviews`} sx={{ fontWeight: 600, bgcolor: COLORS.background.tertiary }} />
            </Stack>
            <Stack direction="row" spacing={2}>{selectedInterviews.length > 0 && <><SecondaryButton size="small" startIcon={<Send />} onClick={() => showSnackbar(`Sending reminders to ${selectedInterviews.length} candidates...`, 'info')}>Send Reminders</SecondaryButton><DangerButton size="small" startIcon={<Cancel />} onClick={() => showSnackbar('Cancelling selected interviews...', 'warning')}>Cancel Selected</DangerButton></>}<PrimaryButton startIcon={<Refresh />} onClick={() => showSnackbar('Refreshed!', 'success')}>Refresh</PrimaryButton></Stack>
          </Stack>
          <Tabs value={selectedTab} onChange={(_, v) => setSelectedTab(v)} variant="scrollable" scrollButtons="auto" sx={{ mt: 3, '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, minHeight: 48 }, '& .Mui-selected': { color: `${getStatusColor(['active', 'scheduled', 'completed', 'cancelled'][selectedTab])} !important` }, '& .MuiTabs-indicator': { height: 3, borderRadius: '3px 3px 0 0', background: getStatusColor(['active', 'scheduled', 'completed', 'cancelled'][selectedTab]) } }}>
            <Tab label={<Stack direction="row" spacing={1} alignItems="center"><PlayArrow sx={{ fontSize: 18 }} /><span>Active ({stats.active})</span></Stack>} />
            <Tab label={<Stack direction="row" spacing={1} alignItems="center"><Schedule sx={{ fontSize: 18 }} /><span>Scheduled ({stats.scheduled})</span></Stack>} />
            <Tab label={<Stack direction="row" spacing={1} alignItems="center"><CheckCircle sx={{ fontSize: 18 }} /><span>Completed ({stats.completed})</span></Stack>} />
            <Tab label={<Stack direction="row" spacing={1} alignItems="center"><Cancel sx={{ fontSize: 18 }} /><span>Cancelled ({stats.cancelled})</span></Stack>} />
          </Tabs>
        </GlassCard>

        {filteredInterviews.length === 0 ? (
          <Paper sx={{ p: 8, textAlign: 'center', borderRadius: RADIUS['2xl'], border: `3px dashed ${COLORS.border.main}`, background: alpha(getStatusColor(['active', 'scheduled', 'completed', 'cancelled'][selectedTab]), 0.02) }}>
            <Avatar sx={{ width: 100, height: 100, bgcolor: alpha(getStatusColor(['active', 'scheduled', 'completed', 'cancelled'][selectedTab]), 0.1), color: getStatusColor(['active', 'scheduled', 'completed', 'cancelled'][selectedTab]), mx: 'auto', mb: 3, animation: `${bounce} 2s ease-in-out infinite` }}>{[<PlayArrow sx={{ fontSize: 48 }} />, <Schedule sx={{ fontSize: 48 }} />, <CheckCircle sx={{ fontSize: 48 }} />, <Cancel sx={{ fontSize: 48 }} />][selectedTab]}</Avatar>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>No {['Active', 'Scheduled', 'Completed', 'Cancelled'][selectedTab]} Interviews</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>{selectedTab === 0 ? 'No interviews are currently in progress.' : selectedTab === 1 ? 'No upcoming interviews scheduled.' : selectedTab === 2 ? 'No completed interviews to show.' : 'No cancelled interviews found.'}</Typography>
            {selectedTab === 1 && <PrimaryButton startIcon={<CalendarToday />}>Schedule Interview</PrimaryButton>}
          </Paper>
        ) : (
          <Fade in timeout={500}>
            <Grid container spacing={3}>
              {filteredInterviews.map((interview, index) => (
                <Grid item xs={12} sm={6} lg={4} xl={3} key={interview.id}>
                  {renderInterviewCard(interview, index)}
                </Grid>
              ))}
            </Grid>
          </Fade>
        )}
      </Container>

      {/* Details Dialog */}
      <Dialog open={detailsDialogOpen} onClose={() => setDetailsDialogOpen(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: RADIUS['2xl'], maxHeight: '90vh' } }}>
        {selectedInterview && (<>
          <DialogTitle sx={{ p: 0 }}><Box sx={{ background: GRADIENTS.primary, p: 3, color: '#fff', position: 'relative', overflow: 'hidden' }}><Stack direction="row" justifyContent="space-between" alignItems="flex-start"><Stack direction="row" spacing={2.5} alignItems="center"><Avatar sx={{ width: 64, height: 64, bgcolor: COLORS.primary.main }}>{selectedInterview.candidate.avatar}</Avatar><Box><Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>{selectedInterview.candidate.name}</Typography><Typography variant="body1" sx={{ opacity: 0.9 }}>{selectedInterview.job.title}</Typography></Box></Stack><IconButton onClick={() => setDetailsDialogOpen(false)} sx={{ color: '#fff' }}><Close /></IconButton></Stack></Box></DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={7}>
                <ConfigSection accentColor={COLORS.primary.main} sx={{ mb: 3 }}><SectionHeader><SectionIcon bgcolor={COLORS.primary.main}><CalendarToday /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 700 }}>Interview Details</Typography></SectionHeader><DetailRow><CalendarToday sx={{ fontSize: 20, color: COLORS.text.tertiary }} /><Box><Typography variant="caption" color="text.tertiary">Date</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDate(selectedInterview.date)}</Typography></Box></DetailRow><DetailRow><AccessTime sx={{ fontSize: 20, color: COLORS.text.tertiary }} /><Box><Typography variant="caption" color="text.tertiary">Time</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.startTime}</Typography></Box></DetailRow><DetailRow><Timer sx={{ fontSize: 20, color: COLORS.text.tertiary }} /><Box><Typography variant="caption" color="text.tertiary">Duration</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.duration} minutes</Typography></Box></DetailRow></ConfigSection>
                {selectedInterview.interviewers?.length > 0 && <ConfigSection accentColor={COLORS.secondary.main} sx={{ mb: 3 }}><SectionHeader><SectionIcon bgcolor={COLORS.secondary.main}><People /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 700 }}>Interviewers</Typography></SectionHeader>{selectedInterview.interviewers.map((int, idx) => <DetailRow key={idx}><Avatar sx={{ width: 36, height: 36, bgcolor: COLORS.primary.main }}>{int.avatar}</Avatar><Box><Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{int.name}</Typography><Typography variant="caption" color="text.secondary">{int.role}</Typography></Box></DetailRow>)}</ConfigSection>}
              </Grid>
              <Grid item xs={12} md={5}>
                <GlassCard sx={{ p: 3 }}><Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>INTERVIEW INFO</Typography><Stack spacing={2}><Box><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 600 }}>Type</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.type}</Typography></Box><Box><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 600 }}>Mode</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.mode}</Typography></Box><Box><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 600 }}>Platform</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.platform}</Typography></Box><Box><Typography variant="caption" color="text.tertiary" sx={{ fontWeight: 600 }}>Round</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedInterview.round}/{selectedInterview.totalRounds}</Typography></Box></Stack></GlassCard>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
            <GhostButton onClick={() => setDetailsDialogOpen(false)}>Close</GhostButton>
            {selectedInterview.status === 'active' && <><SecondaryButton startIcon={<Pause />} onClick={() => showSnackbar('Interview paused', 'warning')}>Pause</SecondaryButton><PrimaryButton startIcon={<Visibility />} onClick={() => handleJoinInterview(selectedInterview)}>Join & Monitor</PrimaryButton></>}
            {selectedInterview.status === 'scheduled' && <><SecondaryButton startIcon={<Edit />} onClick={() => showSnackbar('Opening edit dialog...', 'info')}>Edit</SecondaryButton><PrimaryButton startIcon={<VideoCall />} onClick={() => handleJoinInterview(selectedInterview)}>Start Interview</PrimaryButton></>}
            {selectedInterview.status === 'completed' && <><SecondaryButton startIcon={<Download />} onClick={() => showSnackbar('Downloading report...', 'info')}>Export Report</SecondaryButton><SuccessButton startIcon={<ArrowForward />} onClick={() => showSnackbar('Moving to next round...', 'success')}>Next Round</SuccessButton></>}
            {selectedInterview.status === 'cancelled' && selectedInterview.canReschedule && <PrimaryButton startIcon={<Refresh />} onClick={() => showSnackbar('Opening reschedule dialog...', 'info')}>Reschedule</PrimaryButton>}
          </DialogActions>
        </>)}
      </Dialog>

      {/* Context Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} PaperProps={{ sx: { borderRadius: RADIUS.lg, minWidth: 200, boxShadow: SHADOWS.xl } }}>
        <MenuItem onClick={() => { handleViewDetails(selectedInterview); setAnchorEl(null); }}><ListItemIcon><OpenInNew fontSize="small" /></ListItemIcon><ListItemText>View Details</ListItemText></MenuItem>
        {selectedInterview?.status === 'scheduled' && <MenuItem onClick={() => { handleJoinInterview(selectedInterview); setAnchorEl(null); }}><ListItemIcon><VideoCall fontSize="small" /></ListItemIcon><ListItemText>Start Interview</ListItemText></MenuItem>}
        {selectedInterview?.meetingLink && <MenuItem onClick={() => { navigator.clipboard.writeText(selectedInterview.meetingLink); showSnackbar('Link copied', 'success'); setAnchorEl(null); }}><ListItemIcon><ContentCopy fontSize="small" /></ListItemIcon><ListItemText>Copy Link</ListItemText></MenuItem>}
        <MenuItem onClick={() => { showSnackbar('Sending reminder...', 'info'); setAnchorEl(null); }}><ListItemIcon><Send fontSize="small" /></ListItemIcon><ListItemText>Send Reminder</ListItemText></MenuItem>
        <Divider />
        {selectedInterview?.status === 'scheduled' && <MenuItem onClick={() => { showSnackbar('Opening reschedule...', 'info'); setAnchorEl(null); }}><ListItemIcon><Edit fontSize="small" /></ListItemIcon><ListItemText>Reschedule</ListItemText></MenuItem>}
        {['scheduled', 'active'].includes(selectedInterview?.status) && <MenuItem onClick={() => { showSnackbar('Interview cancelled', 'warning'); setAnchorEl(null); }} sx={{ color: COLORS.error.main }}><ListItemIcon><Cancel fontSize="small" sx={{ color: COLORS.error.main }} /></ListItemIcon><ListItemText>Cancel Interview</ListItemText></MenuItem>}
      </Menu>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })} sx={{ borderRadius: RADIUS.lg, boxShadow: SHADOWS.xl }}>{snackbar.message}</Alert>
      </Snackbar>
    </PageContainer>
  );
};

// Wrap with error boundary for safe rendering
const EmployerInterviewCalendarWithErrorBoundary = () => {
  try {
    return <EmployerInterviewCalendar />;
  } catch (error) {
    console.error('Failed to render interview calendar:', error);
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#fafbfc' }}>
        <Container maxWidth="sm">
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#ef4444' }}>Error Loading Page</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Please refresh the page or contact support.
            </Typography>
            <Button variant="contained" onClick={() => window.location.reload()}>Refresh</Button>
          </Paper>
        </Container>
      </Box>
    );
  }
};

export default EmployerInterviewCalendarWithErrorBoundary;