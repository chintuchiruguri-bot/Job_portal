// src/admin/constants/adminMenuConfig.js

import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import BusinessIcon from '@mui/icons-material/Business';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import TimelineIcon from '@mui/icons-material/Timeline';
import ArticleIcon from '@mui/icons-material/Article';
import FlagIcon from '@mui/icons-material/Flag';
import GavelIcon from '@mui/icons-material/Gavel';
import QueueIcon from '@mui/icons-material/Queue';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import AssessmentIcon from '@mui/icons-material/Assessment';
import StarIcon from '@mui/icons-material/Star';
import DisputeIcon from '@mui/icons-material/Report';
import SpeedIcon from '@mui/icons-material/Speed';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ChatIcon from '@mui/icons-material/Chat';
import EmailIcon from '@mui/icons-material/Email';
import CampaignIcon from '@mui/icons-material/Campaign';
import HelpIcon from '@mui/icons-material/Help';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import BarChartIcon from '@mui/icons-material/BarChart';
import InsightsIcon from '@mui/icons-material/Insights';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import BugReportIcon from '@mui/icons-material/BugReport';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import BackupIcon from '@mui/icons-material/Backup';
import BuildIcon from '@mui/icons-material/Build';
import CategoryIcon from '@mui/icons-material/Category';
import LabelIcon from '@mui/icons-material/Label';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import SettingsIcon from '@mui/icons-material/Settings';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PublicIcon from '@mui/icons-material/Public';
import SecurityIcon from '@mui/icons-material/Security';

export const adminMenuConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: DashboardIcon,
    path: '/admin/dashboard',
    color: '#06B6D4',
  },
  {
    id: 'user-management',
    label: 'User Management',
    icon: PeopleIcon,
    color: '#60A5FA',
    submenu: [
      {
        id: 'jobseekers',
        label: 'Jobseekers',
        icon: PeopleIcon,
        path: '/admin/users/jobseekers',
      },
      {
        id: 'employers',
        label: 'Employers',
        icon: BusinessIcon,
        path: '/admin/users/employers',
      },
      {
        id: 'user-verification',
        label: 'User Verification',
        icon: VerifiedUserIcon,
        path: '/admin/users/verification',
        badge: 12,
      },
      {
        id: 'account-issues',
        label: 'Account Issues',
        icon: ReportProblemIcon,
        path: '/admin/users/issues',
        badge: 5,
      },
      {
        id: 'activity-logs',
        label: 'Activity Logs',
        icon: TimelineIcon,
        path: '/admin/users/activity-logs',
      },
    ],
  },
  {
    id: 'content-management',
    label: 'Content Management',
    icon: ArticleIcon,
    color: '#FB923C',
    submenu: [
      {
        id: 'job-postings',
        label: 'Job Postings',
        icon: WorkIcon,
        path: '/admin/content/jobs',
      },
      {
        id: 'company-profiles',
        label: 'Company Profiles',
        icon: BusinessIcon,
        path: '/admin/content/companies',
      },
      {
        id: 'flagged-content',
        label: 'Flagged Content',
        icon: FlagIcon,
        path: '/admin/content/flagged',
        badge: 8,
      },
      {
        id: 'content-reports',
        label: 'Content Reports',
        icon: GavelIcon,
        path: '/admin/content/reports',
        badge: 15,
      },
      {
        id: 'moderation-queue',
        label: 'Moderation Queue',
        icon: QueueIcon,
        path: '/admin/content/moderation',
        badge: 23,
      },
    ],
  },
  {
    id: 'interview-management',
    label: 'Interview Management',
    icon: VideoLibraryIcon,
    color: '#34D399',
    submenu: [
      {
        id: 'interview-sessions',
        label: 'Interview Sessions',
        icon: VideoLibraryIcon,
        path: '/admin/interviews/sessions',
      },
      {
        id: 'interview-reports',
        label: 'Interview Reports',
        icon: AssessmentIcon,
        path: '/admin/interviews/reports',
      },
      {
        id: 'quality-reviews',
        label: 'Quality Reviews',
        icon: StarIcon,
        path: '/admin/interviews/quality',
      },
      {
        id: 'dispute-resolution',
        label: 'Dispute Resolution',
        icon: DisputeIcon,
        path: '/admin/interviews/disputes',
        badge: 3,
      },
      {
        id: 'performance-metrics',
        label: 'Performance Metrics',
        icon: SpeedIcon,
        path: '/admin/interviews/metrics',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support & Communications',
    icon: SupportAgentIcon,
    color: '#F472B6',
    submenu: [
      {
        id: 'support-tickets',
        label: 'Support Tickets',
        icon: SupportAgentIcon,
        path: '/admin/support/tickets',
        badge: 18,
      },
      {
        id: 'live-chat',
        label: 'Live Chat',
        icon: ChatIcon,
        path: '/admin/support/chat',
        badge: 7,
      },
      {
        id: 'email-management',
        label: 'Email Management',
        icon: EmailIcon,
        path: '/admin/support/emails',
      },
      {
        id: 'announcements',
        label: 'Announcements',
        icon: CampaignIcon,
        path: '/admin/support/announcements',
      },
      {
        id: 'faq-management',
        label: 'FAQ Management',
        icon: HelpIcon,
        path: '/admin/support/faq',
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics & Reports',
    icon: AnalyticsIcon,
    color: '#FBBF24',
    submenu: [
      {
        id: 'user-analytics',
        label: 'User Analytics',
        icon: PeopleIcon,
        path: '/admin/analytics/users',
      },
      {
        id: 'platform-metrics',
        label: 'Platform Metrics',
        icon: TrendingUpIcon,
        path: '/admin/analytics/platform',
      },
      {
        id: 'revenue-reports',
        label: 'Revenue Reports',
        icon: MonetizationOnIcon,
        path: '/admin/analytics/revenue',
      },
      {
        id: 'engagement-stats',
        label: 'Engagement Stats',
        icon: BarChartIcon,
        path: '/admin/analytics/engagement',
      },
      {
        id: 'custom-reports',
        label: 'Custom Reports',
        icon: InsightsIcon,
        path: '/admin/analytics/custom',
      },
    ],
  },
  {
    id: 'system-operations',
    label: 'System Operations',
    icon: HealthAndSafetyIcon,
    color: '#A78BFA',
    submenu: [
      {
        id: 'system-health',
        label: 'System Health',
        icon: HealthAndSafetyIcon,
        path: '/admin/system/health',
      },
      {
        id: 'error-logs',
        label: 'Error Logs',
        icon: BugReportIcon,
        path: '/admin/system/errors',
        badge: 2,
      },
      {
        id: 'performance-monitoring',
        label: 'Performance Monitoring',
        icon: MonitorHeartIcon,
        path: '/admin/system/performance',
      },
      {
        id: 'backup-management',
        label: 'Backup Management',
        icon: BackupIcon,
        path: '/admin/system/backups',
      },
      {
        id: 'maintenance-mode',
        label: 'Maintenance Mode',
        icon: BuildIcon,
        path: '/admin/system/maintenance',
      },
    ],
  },
  {
    id: 'skills-categories',
    label: 'Skills & Categories',
    icon: CategoryIcon,
    color: '#22D3EE',
    submenu: [
      {
        id: 'skill-management',
        label: 'Skill Management',
        icon: LabelIcon,
        path: '/admin/skills/management',
      },
      {
        id: 'job-categories',
        label: 'Job Categories',
        icon: CategoryIcon,
        path: '/admin/skills/categories',
      },
      {
        id: 'industry-tags',
        label: 'Industry Tags',
        icon: LocalOfferIcon,
        path: '/admin/skills/tags',
      },
      {
        id: 'certification-management',
        label: 'Certification Management',
        icon: CardMembershipIcon,
        path: '/admin/skills/certifications',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: SettingsIcon,
    color: '#9CA3AF',
    submenu: [
      {
        id: 'profile-settings',
        label: 'Profile Settings',
        icon: AccountCircleIcon,
        path: '/admin/settings/profile',
      },
      {
        id: 'notification-preferences',
        label: 'Notification Preferences',
        icon: NotificationsIcon,
        path: '/admin/settings/notifications',
      },
      {
        id: 'regional-settings',
        label: 'Regional Settings',
        icon: PublicIcon,
        path: '/admin/settings/regional',
      },
      {
        id: 'access-control',
        label: 'Access Control',
        icon: SecurityIcon,
        path: '/admin/settings/access',
      },
    ],
  },
];

export default adminMenuConfig;