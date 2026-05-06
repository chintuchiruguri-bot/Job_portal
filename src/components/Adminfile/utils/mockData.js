// src/components/Adminfile/utils/mockData.js

export const adminDashboardStats = [
  {
    id: 1,
    label: 'Total Users',
    value: '2.5M',
    change: '+12.5%',
    trend: 'up',
    icon: 'Users',
    color: '#667eea',
  },
  {
    id: 2,
    label: 'Active Jobs',
    value: '45.2K',
    change: '+8.3%',
    trend: 'up',
    icon: 'Work',
    color: '#764ba2',
  },
  {
    id: 3,
    label: 'Interviews Today',
    value: '1,234',
    change: '-2.1%',
    trend: 'down',
    icon: 'VideoCall',
    color: '#f093fb',
  },
  {
    id: 4,
    label: 'Revenue (Today)',
    value: '$45.2K',
    change: '+24.5%',
    trend: 'up',
    icon: 'Payment',
    color: '#4facfe',
  },
];

export const userActivityData = [
  { name: 'Mon', users: 4000, interviews: 2400, jobs: 2210 },
  { name: 'Tue', users: 3000, interviews: 1398, jobs: 2290 },
  { name: 'Wed', users: 2000, interviews: 9800, jobs: 2000 },
  { name: 'Thu', users: 2780, interviews: 3908, jobs: 2108 },
  { name: 'Fri', users: 1890, interviews: 4800, jobs: 2010 },
  { name: 'Sat', users: 2390, interviews: 3800, jobs: 2000 },
  { name: 'Sun', users: 3490, interviews: 4300, jobs: 2100 },
];

export const revenueData = [
  { name: 'Jan', revenue: 45000, target: 40000 },
  { name: 'Feb', revenue: 52000, target: 50000 },
  { name: 'Mar', revenue: 48000, target: 45000 },
  { name: 'Apr', revenue: 61000, target: 55000 },
  { name: 'May', revenue: 55000, target: 52000 },
  { name: 'Jun', revenue: 67000, target: 60000 },
];

export const recentActivities = [
  {
    id: 1,
    user: 'John Doe',
    action: 'Posted a new job',
    time: '2 hours ago',
    status: 'success',
    avatar: 'JD',
  },
  {
    id: 2,
    user: 'Sarah Smith',
    action: 'Completed an interview',
    time: '4 hours ago',
    status: 'success',
    avatar: 'SS',
  },
  {
    id: 3,
    user: 'Mike Johnson',
    action: 'Account flagged for review',
    time: '6 hours ago',
    status: 'warning',
    avatar: 'MJ',
  },
  {
    id: 4,
    user: 'Emily Brown',
    action: 'Applied for a job',
    time: '8 hours ago',
    status: 'info',
    avatar: 'EB',
  },
];

export const topCompanies = [
  {
    id: 1,
    name: 'TechNova',
    jobs: 45,
    hires: 23,
    status: 'Active',
  },
  {
    id: 2,
    name: 'DataMint',
    jobs: 32,
    hires: 18,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Cloudify',
    jobs: 28,
    hires: 15,
    status: 'Active',
  },
  {
    id: 4,
    name: 'FinPeak',
    jobs: 19,
    hires: 12,
    status: 'Pending Review',
  },
];

export const usersData = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    type: 'Job Seeker',
    status: 'Active',
    joinDate: '2024-01-15',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    type: 'Employer',
    status: 'Active',
    joinDate: '2024-02-10',
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol@example.com',
    type: 'Job Seeker',
    status: 'Inactive',
    joinDate: '2024-03-05',
  },
  {
    id: 4,
    name: 'David Wilson',
    email: 'david@example.com',
    type: 'Employer',
    status: 'Active',
    joinDate: '2024-01-20',
  },
  {
    id: 5,
    name: 'Eva Martinez',
    email: 'eva@example.com',
    type: 'Job Seeker',
    status: 'Suspended',
    joinDate: '2024-04-12',
  },
];

export const jobsData = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'TechNova',
    status: 'Active',
    applicants: 45,
    posted: '2024-01-10',
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    company: 'DataMint',
    status: 'Active',
    applicants: 32,
    posted: '2024-01-08',
  },
  {
    id: 3,
    title: 'Full Stack Developer',
    company: 'Cloudify',
    status: 'Draft',
    applicants: 0,
    posted: '2024-01-12',
  },
  {
    id: 4,
    title: 'Data Analyst',
    company: 'FinPeak',
    status: 'Closed',
    applicants: 28,
    posted: '2023-12-01',
  },
];

export const interviewData = [
  {
    id: 1,
    candidate: 'John Smith',
    position: 'React Developer',
    company: 'TechNova',
    status: 'Scheduled',
    date: '2024-01-20',
    time: '10:00 AM',
  },
  {
    id: 2,
    candidate: 'Jane Doe',
    position: 'UI/UX Designer',
    company: 'DataMint',
    status: 'Completed',
    date: '2024-01-15',
    time: '02:00 PM',
  },
  {
    id: 3,
    candidate: 'Mike Chen',
    position: 'Full Stack Developer',
    company: 'Cloudify',
    status: 'Pending',
    date: '2024-01-22',
    time: '11:30 AM',
  },
  {
    id: 4,
    candidate: 'Sarah Lee',
    position: 'Data Analyst',
    company: 'FinPeak',
    status: 'Rescheduled',
    date: '2024-01-25',
    time: '03:00 PM',
  },
];

export const supportTicketsData = [
  {
    id: 'TKT-001',
    user: 'John Doe',
    subject: 'Login issues',
    priority: 'High',
    status: 'Open',
    created: '2024-01-18',
  },
  {
    id: 'TKT-002',
    user: 'Sarah Smith',
    subject: 'Payment error',
    priority: 'Medium',
    status: 'In Progress',
    created: '2024-01-17',
  },
  {
    id: 'TKT-003',
    user: 'Mike Johnson',
    subject: 'Feature request',
    priority: 'Low',
    status: 'Resolved',
    created: '2024-01-16',
  },
];

export const platformMetrics = {
  totalUsers: '2.5M',
  activeUsers: '1.8M',
  totalCompanies: '45.2K',
  totalJobs: '350K',
  totalInterviews: '125K',
  successRate: '98%',
  averageHiringTime: '3 days',
  platformUptime: '99.95%',
};
