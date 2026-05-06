import React, { useState } from 'react';
import {
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Typography,
  Avatar,
  Chip,
  IconButton,
  MenuItem,
  Stack,
  Divider,
  Alert
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, PhotoCamera } from '@mui/icons-material';

const initialProfile = {
  firstName: '',
  middleName: '',
  lastName: '',
  email: '',
  phone: '',
  dob: '',
  currentAddress: '',
  sameAsPermanent: false,
  permanentAddress: '',
  gender: '',
  category: '',
  maritalStatus: '',
  disability: { has: false, percent: '', proof: null },
  workPermits: [],
  profileImage: null,
  languages: [],
  education: [],
  career: [],
  skills: [],
  profileHeadline: '',
  profileSummary: ''
};

export default function ProfileForm() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('jobseeker_profile');
      return saved ? JSON.parse(saved) : initialProfile;
    } catch (e) {
      return initialProfile;
    }
  });
  const [alert, setAlert] = useState(null);

  const handleChange = (key) => (e) => {
    const value = e?.target?.type === 'checkbox' ? e.target.checked : e.target.value;
    setProfile((p) => ({ ...p, [key]: value }));
  };

  const handleFile = (key) => (e) => {
    const f = e.target.files && e.target.files[0];
    setProfile((p) => ({ ...p, [key]: f || null }));
  };

  const addEducation = () => {
    setProfile((p) => ({ ...p, education: [...p.education, { level: '', institution: '', start: '', end: '', score: '' }] }));
  };

  const updateEducation = (idx, field) => (e) => {
    const val = e.target.value;
    setProfile((p) => {
      const ed = [...p.education];
      ed[idx] = { ...ed[idx], [field]: val };
      return { ...p, education: ed };
    });
  };

  const removeEducation = (idx) => {
    setProfile((p) => ({ ...p, education: p.education.filter((_, i) => i !== idx) }));
  };

  const addCareer = () => {
    setProfile((p) => ({ ...p, career: [...p.career, { title: '', company: '', type: '', start: '', end: '', responsibilities: '' }] }));
  };

  const updateCareer = (idx, field) => (e) => {
    const val = e.target.value;
    setProfile((p) => {
      const c = [...p.career];
      c[idx] = { ...c[idx], [field]: val };
      return { ...p, career: c };
    });
  };

  const removeCareer = (idx) => {
    setProfile((p) => ({ ...p, career: p.career.filter((_, i) => i !== idx) }));
  };

  const addSkill = (skill) => {
    if (!skill) return;
    setProfile((p) => ({ ...p, skills: [...p.skills, skill] }));
  };

  const saveProfile = () => {
    // basic validation
    if (!profile.firstName || !profile.lastName) {
      setAlert({ type: 'error', message: 'Please provide at least first and last name.' });
      return;
    }
    localStorage.setItem('jobseeker_profile', JSON.stringify(profile));
    setAlert({ type: 'success', message: 'Profile saved locally. You can export or sync with server later.' });
  };

  return (
    <Paper sx={{ p: 3 }} elevation={0}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Complete Your Profile</Typography>
      {alert && (
        <Alert severity={alert.type} sx={{ mb: 2 }} onClose={() => setAlert(null)}>{alert.message}</Alert>
      )}

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>A) Self Details</Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={4}>
            <TextField label="First Name" fullWidth value={profile.firstName} onChange={handleChange('firstName')} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Middle Name" fullWidth value={profile.middleName} onChange={handleChange('middleName')} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Last Name" fullWidth value={profile.lastName} onChange={handleChange('lastName')} />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField label="Email" fullWidth value={profile.email} onChange={handleChange('email')} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Phone" fullWidth value={profile.phone} onChange={handleChange('phone')} />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField label="Date of Birth" type="date" InputLabelProps={{ shrink: true }} fullWidth value={profile.dob} onChange={handleChange('dob')} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField label="Current Address" fullWidth value={profile.currentAddress} onChange={handleChange('currentAddress')} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Permanent Address" fullWidth value={profile.permanentAddress} onChange={handleChange('permanentAddress')} />
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField select label="Gender" fullWidth value={profile.gender} onChange={handleChange('gender')}>
              <MenuItem value="">Prefer not to say</MenuItem>
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField select label="Category" fullWidth value={profile.category} onChange={handleChange('category')}>
              <MenuItem value="General">General</MenuItem>
              <MenuItem value="OBC">OBC</MenuItem>
              <MenuItem value="SC">SC</MenuItem>
              <MenuItem value="ST">ST</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField select label="Marital Status" fullWidth value={profile.maritalStatus} onChange={handleChange('maritalStatus')}>
              <MenuItem value="single">Single</MenuItem>
              <MenuItem value="married">Married</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={3}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button variant="contained" component="label" startIcon={<PhotoCamera />}>
                Upload Photo
                <input hidden accept="image/*" type="file" onChange={handleFile('profileImage')} />
              </Button>
              {profile.profileImage && (
                <Avatar src={URL.createObjectURL(profile.profileImage)} sx={{ width: 56, height: 56 }} />
              )}
            </Stack>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>B) Education</Typography>
        <Box sx={{ mt: 2 }}>
          {profile.education.map((ed, idx) => (
            <Paper key={idx} sx={{ p: 2, mb: 2 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={3}>
                  <TextField select label="Level" fullWidth value={ed.level} onChange={updateEducation(idx, 'level')}>
                    <MenuItem value="PhD">PhD</MenuItem>
                    <MenuItem value="PG/MS">PG / MS</MenuItem>
                    <MenuItem value="UG">UG</MenuItem>
                    <MenuItem value="12th">12th / Diploma</MenuItem>
                    <MenuItem value="10th">10th</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={5}>
                  <TextField label="Institute / University" fullWidth value={ed.institution} onChange={updateEducation(idx, 'institution')} />
                </Grid>
                <Grid item xs={6} md={2}>
                  <TextField label="Start" type="month" fullWidth value={ed.start} onChange={updateEducation(idx, 'start')} />
                </Grid>
                <Grid item xs={6} md={2}>
                  <TextField label="End" type="month" fullWidth value={ed.end} onChange={updateEducation(idx, 'end')} />
                </Grid>
                <Grid item xs={9} md={10}>
                  <TextField label="Score (%, CGPA)" fullWidth value={ed.score} onChange={updateEducation(idx, 'score')} />
                </Grid>
                <Grid item xs={3} md={2}>
                  <IconButton color="error" onClick={() => removeEducation(idx)}><DeleteIcon /></IconButton>
                </Grid>
              </Grid>
            </Paper>
          ))}
          <Button startIcon={<AddIcon />} onClick={addEducation} sx={{ mt: 1 }}>Add Qualification</Button>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>C) Career Details</Typography>
        <Box sx={{ mt: 2 }}>
          {profile.career.map((c, idx) => (
            <Paper key={idx} sx={{ p: 2, mb: 2 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={4}>
                  <TextField label="Job Title" fullWidth value={c.title} onChange={updateCareer(idx, 'title')} />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField label="Company" fullWidth value={c.company} onChange={updateCareer(idx, 'company')} />
                </Grid>
                <Grid item xs={6} md={2}>
                  <TextField label="Start" type="month" fullWidth value={c.start} onChange={updateCareer(idx, 'start')} />
                </Grid>
                <Grid item xs={6} md={2}>
                  <TextField label="End" type="month" fullWidth value={c.end} onChange={updateCareer(idx, 'end')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Responsibilities" fullWidth multiline rows={3} value={c.responsibilities} onChange={updateCareer(idx, 'responsibilities')} />
                </Grid>
                <Grid item xs={12} sx={{ textAlign: 'right' }}>
                  <IconButton color="error" onClick={() => removeCareer(idx)}><DeleteIcon /></IconButton>
                </Grid>
              </Grid>
            </Paper>
          ))}
          <Button startIcon={<AddIcon />} onClick={addCareer}>Add Work Experience</Button>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>D) Accomplishments & Profile</Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField label="Profile Headline" fullWidth value={profile.profileHeadline} onChange={handleChange('profileHeadline')} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Profile Summary" fullWidth multiline rows={6} value={profile.profileSummary} onChange={handleChange('profileSummary')} />
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant="outlined" onClick={() => { setProfile(initialProfile); localStorage.removeItem('jobseeker_profile'); }}>Reset</Button>
        <Button variant="contained" onClick={saveProfile}>Save Profile</Button>
      </Box>
    </Paper>
  );
}
