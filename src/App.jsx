import React, { Suspense, lazy, StrictMode } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { alpha } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Contexts
import { UserProvider } from './components/Jobseekerfile/contexts/UserContext';
import { InterviewProvider } from './components/Jobseekerfile/contexts/InterviewContext';

// Lazy loaded components
const ResumeBuild = lazy(() => import('./components/Jobseekerfile/resume/ResumeBuild'));
const CareerCoach = lazy(() => import('./components/Jobseekerfile/coach/CareerCoach'));
const Achievements = lazy(() => import('./components/Jobseekerfile/achievements/Achievements'));
const CareerInsights = lazy(() => import('./components/Jobseekerfile/insights/CareerInsights'));
const AIJobMatch = lazy(() => import('./components/Jobseekerfile/insights/AIJobMatch'));
const ResumeScan = lazy(() => import('./components/Jobseekerfile/resume/AIResumeScanner'));
const SalaryInsight = lazy(() => import('./components/Jobseekerfile/insights/SalaryInsight'));
const SkillGapAnalysis = lazy(() => import('./components/Jobseekerfile/insights/SkillGapAnalysis'));
const SkillAnalysis = lazy(() => import('./components/Jobseekerfile/insights/SkillAnalysis'));

// Loading fallback component
import LoadingFallback from './components/common/LoadingFallback';

// Regular imports
import DashboardLayout from './components/Jobseekerfile/dashboard/DashboardLayout';
import Dashboard from './components/Jobseekerfile/dashboard/Dashboard';
import InterviewSchedule from './components/Jobseekerfile/interview/InterviewSchedule';
import InterviewStatus from './components/Jobseekerfile/interview/InterviewStatus';
import MockInterview from './components/Jobseekerfile/interview/MockInterview';
import Subscription from './components/Jobseekerfile/subscription/Subscription';
import Portfolio from './components/Jobseekerfile/portfolio/Portfolio';
import SavedJobs from './components/Jobseekerfile/jobs/SavedJobs';
import JobAlerts from './components/Jobseekerfile/alerts/JobAlerts';
import Messages from './components/Jobseekerfile/messages/Messages';
import ApplicationTracker from './components/Jobseekerfile/applications/ApplicationTracker';
import DocumentVerification from './components/Jobseekerfile/documents/DocumentVerification';
import Settings from './components/Jobseekerfile/settings/Settings';
import HelpCenter from './components/Jobseekerfile/help/HelpCenter';
import Profile from './components/Jobseekerfile/profile/Profile';
import HomePage from './components/Jobseekerfile/home/HomePage';
import JobseekerBillingHistory from './components/Jobseekerfile/subscription/BillingHistory';
import JobseekerInvoices from './components/Jobseekerfile/subscription/Invoices';
import JobseekerWallet from './components/Jobseekerfile/subscription/Wallet';
import JobSeekerLogin from './components/auth/JobSeekerLogin';
import EmployerLogin from './components/auth/EmployerLogin';
import JobseekerSignUp from './components/auth/JobseekerSignUp';
import JobseekerForgot from './components/auth/JobseekerForgot';
import EmployerDashboard from './components/Employerfile/Pages/DashboardOverview';
import EmployerMainLayout from './components/Employerfile/Layouts/EmployerLayout';

// Admin imports
import AdminLayout from './components/Adminfile/components/layout/AdminLayout';
import AdminLogin from './components/Adminfile/components/layout/AdminLogin';
import AdminDashboard from './components/Adminfile/pages/Dashboard/AdminDashboard';
// Employer pages
import PostNewJob from './components/Employerfile/Pages/jobs/PostNewJob';
import JobPostWizard from './components/Employerfile/Pages/jobs/JobPostWizard';
import ActiveJobs from './components/Employerfile/Pages/jobs/ActiveJobs';
import DraftJobs from './components/Employerfile/Pages/jobs/DraftJobs';
import ClosedJobs from './components/Employerfile/Pages/jobs/ClosedJobs';
import AllApplications from './components/Employerfile/Pages/candidates/AllApplications';
import SelectedCandidates from './components/Employerfile/Pages/candidates/SelectedCandidates';

import CandidateDetailView from './components/Employerfile/Pages/JobDetails/Candidatedetail.jsx/Candidatedetail12';
import PendingCandidates from './components/Employerfile/Pages/candidates/PendingCandidates';
import CandidatesMangement from './components/Employerfile/Pages/candidates/CandidatesMangement';
const ActiveInterviews = lazy(() => import('./components/Employerfile/Pages/interview/ActiveInterviews').catch(err => { console.error('Error loading ActiveInterviews:', err); return { default: () => <div style={{ padding: '20px', textAlign: 'center' }}>Error loading interviews page. Please refresh.</div> }; }));
import CreateInterview from './components/Employerfile/Pages/interview/CreateInterview';
import InterviewReportView from './components/Employerfile/Pages/interview/InterviewReportView';
import Inbox from './components/Employerfile/Pages/messages/Inbox';
import HiringMetrics from './components/Employerfile/Pages/analytics/HiringMetrics';
import ApplicationReports from './components/Employerfile/Pages/analytics/ApplicationReports';
import EmployerAnalytics from './components/Employerfile/Pages/analytics/EmployerAnalytics';
import FunnalChart from './components/Employerfile/employer/Analytics/FunnalChart';
import CompanyProfile from './components/Employerfile/Pages/Settings/CompanyProfile';
import IntegrationSettings from './components/Employerfile/Pages/Settings/IntegratioSettings';
import InterviewSettings from './components/Employerfile/Pages/Settings/InterviewSettings';
import NotificationSettings from './components/Employerfile/Pages/Settings/NotificationSettings';
import UserManagement from './components/Employerfile/Pages/Settings/UserManagement';
// Billing & Plans - Employer
import BillingHistory from './components/Employerfile/Pages/Billing&plans/BillingHistory';
import Invoices from './components/Employerfile/Pages/Billing&plans/Invoice';
import EmployerWallet from './components/Employerfile/Pages/Billing&plans/Wallet';
import ShortlistedCandidates from './components/Employerfile/Pages/candidates/ShortListed';
// Prefer the JobDetails component from the `JobDetails` folder for the latest UI
import JobDetails from './components/Employerfile/Pages/JobDetails/Jobdetails';
import SubscriptionPlan from './components/Employerfile/Pages/Billing&plans/SubscriptionPlan';
// import UpgradePlan from './components/Employerfile/Pages/Billing&plans/Wallet';
// Help & Support - Employer
import EmployerHelpCenter from './components/Employerfile/Pages/Help&Support/HelpCenter';
import SubmitFeedback from './components/Employerfile/Pages/Help&Support/SubmitFeedback';
import ContactSupport from './components/Employerfile/Pages/Help&Support/ContanctSupport';
import Tutorials from './components/Employerfile/Pages/Help&Support/Tutorials';
import EmployerForgot from './components/auth/EmployerForgot';
import EmployerSignUp from './components/auth/EmployerSignUp';
// AI Interview Scheduler page
import AiInterviewSchedulePage from './components/Employerfile/Pages/AiInterviewSchedule/AiInterviewSchedulePage';

// Super Admin imports
import SuperAdminDashboardLayout from './components/SuperAdmin/DashboardLayout/SuperAdmin_DashboardLayout';
import SuperAdminDashboard from './components/SuperAdmin/SuperAdmin_Dashboard/SuperAdmin_Dashoard';
import AllJobseekers from './components/SuperAdmin/User Managment/Jobseeker Management/AllJobseekers';
import SuperAdminVerfication from './components/SuperAdmin/User Managment/Jobseeker Management/SuperAdmin_Verfication';
import Approved from './components/SuperAdmin/User Managment/Jobseeker Management/Approved';
import Pending from './components/SuperAdmin/User Managment/Jobseeker Management/Pending';
import OnHold from './components/SuperAdmin/User Managment/Jobseeker Management/OnHold';
import Rejected from './components/SuperAdmin/User Managment/Jobseeker Management/Rejected';
import Deleted from './components/SuperAdmin/User Managment/Jobseeker Management/Deleted';
import AllEmployers from './components/SuperAdmin/User Managment/Employer Management/AllEmployers';
import EmpVerification from './components/SuperAdmin/User Managment/Employer Management/Emp_Verification';
import EmpApproved from './components/SuperAdmin/User Managment/Employer Management/Emp_Approved';
import EmpPending from './components/SuperAdmin/User Managment/Employer Management/Emp_Pending';
import EmpOnHold from './components/SuperAdmin/User Managment/Employer Management/Emp_OnHold';
import EmpRejected from './components/SuperAdmin/User Managment/Employer Management/Emp_Rejected';
import EmpDeleted from './components/SuperAdmin/User Managment/Employer Management/Emp_Deleted';
import AllAdmins from './components/SuperAdmin/User Managment/Admins/AllAdmins';
import NewAdmin from './components/SuperAdmin/User Managment/Admins/New_Admin';
import RolesPermissions from './components/SuperAdmin/User Managment/Admins/RollsPermissions';
import ActiveAdmins from './components/SuperAdmin/User Managment/Admins/ActiveAdmins';
import InactiveAdmin from './components/SuperAdmin/User Managment/Admins/InactiveAdmin';
import ActivityLogs from './components/SuperAdmin/User Managment/Admins/ActiveLogs';
import AllCompanies from './components/SuperAdmin/User Managment/Companies/AllCompanies';
import Com_DocVerification from './components/SuperAdmin/User Managment/Companies/Verification/Com_DocVerification';
import Com_PendingApprovals from './components/SuperAdmin/User Managment/Companies/Verification/Com_PendingApprovals';
import Com_Approved from './components/SuperAdmin/User Managment/Companies/Verification/Com_Approved';
import Com_OnHold from './components/SuperAdmin/User Managment/Companies/Verification/Com_OnHold';
import Com_Rejected from './components/SuperAdmin/User Managment/Companies/Verification/Com_Rejected';
import Com_Profiles from './components/SuperAdmin/User Managment/Companies/Com_Profiles';
import Com_AssignAdmin from './components/SuperAdmin/User Managment/Companies/Com_AssignAdmin';
import Com_Performance from './components/SuperAdmin/User Managment/Companies/Com_Performance';
import ComplianceTracking from './components/SuperAdmin/User Managment/Companies/Compliance_Tracking';
import AllRecordings from './components/SuperAdmin/AI_Interview/Interview_Recordings/All_Recordings';
import Flagged_Interview from './components/SuperAdmin/AI_Interview/Interview_Recordings/Flagged_Interview';
import Search_Recordings from './components/SuperAdmin/AI_Interview/Interview_Recordings/Search_Recordings';
import Expert_Data from './components/SuperAdmin/AI_Interview/Interview_Recordings/Expert_Data';
import DetectedCases from './components/SuperAdmin/AI_Interview/Fraud Detection/Detected_Fraud';
import InvestigationQueue from './components/SuperAdmin/AI_Interview/Fraud Detection/Investigation_Queue';
import DeclinedCases from './components/SuperAdmin/AI_Interview/Fraud Detection/Declined_Interviews';
import FraudPatterns from './components/SuperAdmin/AI_Interview/Fraud Detection/Fraud_Patterns';
import InterviewTemplates from './components/SuperAdmin/AI_Interview/AI_Configuration/Interview_Templates';
import Question_Banks from './components/SuperAdmin/AI_Interview/AI_Configuration/Question_Banks';
import AI_Model_Settings from './components/SuperAdmin/AI_Interview/AI_Configuration/AI_Model_Settings';
import Scoring from './components/SuperAdmin/AI_Interview/AI_Configuration/Scoring_Algorithms';
import PerformanceTuning from './components/SuperAdmin/AI_Interview/AI_Configuration/Performance_Tuning';
import SuccessRates from './components/SuperAdmin/AI_Interview/Analytics/Success_Rates';
import AverageScores from './components/SuperAdmin/AI_Interview/Analytics/Average_Scores';
import TimeAnalytics from './components/SuperAdmin/AI_Interview/Analytics/Time_Analytics';
import FeedbackAnalysis from './components/SuperAdmin/AI_Interview/Analytics/Feedback_Analysis';
import TodayTransactions from './components/SuperAdmin/PaymentControls/Overview/Today';
import WeeklySummary from './components/SuperAdmin/PaymentControls/Overview/week';
import MonthlySummary from './components/SuperAdmin/PaymentControls/Overview/Month';
import YearlySummary from './components/SuperAdmin/PaymentControls/Overview/year';
import RevenueReports from './components/SuperAdmin/PaymentControls/Reports&Analytics/RevenueReports';
import PaymentAnalysis from './components/SuperAdmin/PaymentControls/Reports&Analytics/PaymentAnalysis';
import TransactionHistory from './components/SuperAdmin/PaymentControls/Reports&Analytics/Transations';
import RefundManagement from './components/SuperAdmin/PaymentControls/Reports&Analytics/Refunds';
import FailedPayments from './components/SuperAdmin/PaymentControls/Reports&Analytics/FailedPayments';
import SubscriptionPlans from './components/SuperAdmin/PaymentControls/Plans&Prices/SubscriptionPlans';
import ManagePlans from './components/SuperAdmin/PaymentControls/Plans&Prices/ManagePlans';
import OffersDiscounts from './components/SuperAdmin/PaymentControls/Plans&Prices/Offers&Discounts';
import CustomPlans from './components/SuperAdmin/PaymentControls/Plans&Prices/CustomPlans';
import PlanAnalytics from './components/SuperAdmin/PaymentControls/Plans&Prices/PlanAnalytics';
import PendingApprovals from './components/SuperAdmin/PaymentControls/PendingActions/PendingApprovals';
import RefundRequests from './components/SuperAdmin/PaymentControls/PendingActions/RefundRequests';
import Disputes from './components/SuperAdmin/PaymentControls/PendingActions/Dispute_Resolutions';
import ManualReview from './components/SuperAdmin/PaymentControls/PendingActions/ManualReview';
import GatewayConfiguration from './components/SuperAdmin/PaymentControls/PaymentGateways/Configuration';
import GatewayIntegration from './components/SuperAdmin/PaymentControls/PaymentGateways/Integrations';
import GatewayAnalytics from './components/SuperAdmin/PaymentControls/PaymentGateways/Performance';
import ActiveGateways from './components/SuperAdmin/PaymentControls/PaymentGateways/ActiveGateways';
import Branding from './components/SuperAdmin/Settings/GlobalSettings/Branding';
import ColorSchemes from './components/SuperAdmin/Settings/GlobalSettings/ColorSchemes';
import LogoIdentity from './components/SuperAdmin/Settings/GlobalSettings/Logo&Identity';
import EmailTemplates from './components/SuperAdmin/Settings/GlobalSettings/EmailTemplates';
import TermsOfService from './components/SuperAdmin/Settings/Policies&Legal/TermsofService';
import PrivacyPolicy from './components/SuperAdmin/Settings/Policies&Legal/PrivacyPolicy';
import CookiePolicy from './components/SuperAdmin/Settings/Policies&Legal/CookiePolicy';
import GDPR from './components/SuperAdmin/Settings/Policies&Legal/GDPR';
import DataRetention from './components/SuperAdmin/Settings/Policies&Legal/DataRetention';
import BasePricing from './components/SuperAdmin/Settings/Pricing/BasePricing';
import RegionalPricing from './components/SuperAdmin/Settings/Pricing/RegionalPricing';
import VolumeDiscounts from './components/SuperAdmin/Settings/Pricing/VolumeDiscounts';
import TaxConfiguration from './components/SuperAdmin/Settings/Pricing/TaxConfig';
import ModelSelection from './components/SuperAdmin/Settings/Ai-parameters/ModelSelection';
import ConfidenceThresholds from './components/SuperAdmin/Settings/Ai-parameters/Thresholds';
import DurationLimits from './components/SuperAdmin/Settings/Ai-parameters/DurationLimits';
import Complexity from './components/SuperAdmin/Settings/Ai-parameters/Complexity';
import ScoringWeights from './components/SuperAdmin/Settings/Ai-parameters/ScoringWeights';
import FeatureToggle from './components/SuperAdmin/Settings/Features/Enable&Disable';
import BetaFeatures from './components/SuperAdmin/Settings/Features/BetaFeatures';
import FeatureFlags from './components/SuperAdmin/Settings/Features/FeatureFlags';
import ABTesting from './components/SuperAdmin/Settings/Features/A_BTesting';
import ThirdPartyAPI from './components/SuperAdmin/Settings/Integrations/3rdParty_API';
import Webhooks from './components/SuperAdmin/Settings/Integrations/Webhooks';
import SSOConfiguration from './components/SuperAdmin/Settings/Integrations/SSO Configuration';
import CalendarIntegrations from './components/SuperAdmin/Settings/Integrations/Calendar';
import UserGrowth from './components/SuperAdmin/Analytics&Insights/PlatformAnalytics/UserGrowth';
import EngagementMetrics from './components/SuperAdmin/Analytics&Insights/PlatformAnalytics/Engagement';
import Conversions from './components/SuperAdmin/Analytics&Insights/PlatformAnalytics/Conversions';
import Retention from './components/SuperAdmin/Analytics&Insights/PlatformAnalytics/Retention';
import MRRARRAnalytics from './components/SuperAdmin/Analytics&Insights/RevenueAnalytics/MRR&ARR';
import CustomerLTV from './components/SuperAdmin/Analytics&Insights/RevenueAnalytics/CustomerLTV';
import Churn from './components/SuperAdmin/Analytics&Insights/RevenueAnalytics/Churn';
import InterviewVolume from './components/SuperAdmin/Analytics&Insights/InterviewAnalytics/Volume';
import InterviewSuccessRates from './components/SuperAdmin/Analytics&Insights/InterviewAnalytics/SuccessRates';
import AIPerformance from './components/SuperAdmin/Analytics&Insights/InterviewAnalytics/AIPerformance';
import QualityMetrics from './components/SuperAdmin/Analytics&Insights/InterviewAnalytics/Quality';
import TopCompanies from './components/SuperAdmin/Analytics&Insights/CompanyAnalytics/TopCompanies';
import HiringTrends from './components/SuperAdmin/Analytics&Insights/CompanyAnalytics/HiringTrends';
import JobPostings from './components/SuperAdmin/Analytics&Insights/CompanyAnalytics/JobPostings';
import Engagement from './components/SuperAdmin/Analytics&Insights/CompanyAnalytics/Engagement';
import InDemandSkills from './components/SuperAdmin/Analytics&Insights/SkillTrends/In-DemandSkills';
import SkillGrowth from './components/SuperAdmin/Analytics&Insights/SkillTrends/SkillGrowth';
import IndustryTrends from './components/SuperAdmin/Analytics&Insights/SkillTrends/IndustryTrends';
import SkillGapAnalysisAdmin from './components/SuperAdmin/Analytics&Insights/SkillTrends/SkillGap';
import ReportBuilder from './components/SuperAdmin/Analytics&Insights/CustomReports/ReportBuilder';
import ScheduledReports from './components/SuperAdmin/Analytics&Insights/CustomReports/Scheduled';
import ExportData from './components/SuperAdmin/Analytics&Insights/CustomReports/ExportData';
import Visualizations from './components/SuperAdmin/Analytics&Insights/CustomReports/Visualizations';
import AllActivity from './components/SuperAdmin/Security&Compliance/AuditLogs/AllActivity';
import AdminActions from './components/SuperAdmin/Security&Compliance/AuditLogs/AdminActions';
import UserActions from './components/SuperAdmin/Security&Compliance/AuditLogs/UserActions';
import SystemEvents from './components/SuperAdmin/Security&Compliance/AuditLogs/System Events';
import SecurityEvents from './components/SuperAdmin/Security&Compliance/AuditLogs/SecurityEvents';
import RevenueTrends from './components/SuperAdmin/Analytics&Insights/RevenueAnalytics/RevenueTrends';
import Policies from './components/SuperAdmin/Security&Compliance/DataRetention/Policies';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <HomePage />,
    },
    {
      path: '/login',
      element: <HomePage />,
    },
    {
      path: '/jobseeker/signin',
      element: <JobSeekerLogin />,
    },
    {
      path: '/jobseeker/signup',
      element: <JobseekerSignUp />,
    },
    {
      path: '/jobseeker/forgot-password',
      element: <JobseekerForgot />,
    },
    {
      path: '/login/jobseeker',
      element: <JobSeekerLogin />,
    },
    {
      path: '/login/employer',
      element: <EmployerLogin />,
    },
    {
      path: '/signup',
      element: <JobseekerSignUp />,
    },
    {
      path: '/signin',
      element: <JobSeekerLogin />,
    },
    {
      path: '/jobseeker-forgot',
      element: <JobseekerForgot />,
    },
    {
      path: '/employer-dashboard',
      element: <EmployerMainLayout />,
      children: [
        {
          index: true,
          element: <EmployerDashboard />,
        },
        {
          path: 'overview',
          element: <EmployerDashboard />,
        },
        {
          path: 'create-job',
          element: <PostNewJob />,
        },
        {
          path: 'create-job/wizard',
          element: <JobPostWizard />,
        },
        {
          path: 'jobs',
          element: <ActiveJobs />,
        },
        {
          path: 'jobs/:jobId',
          element: <JobDetails />,
        },
        {
          path: 'jobs/:jobId/candidates',
          element: <CandidatesMangement />,
        },
        {
          path: 'active-jobs',
          element: <ActiveJobs />,
        },
        {
          path: 'drafts',
          element: <DraftJobs />,
        },
        {
          path: 'closedjobs',
          element: <ClosedJobs />,
        },
        {
          path: 'applicants',
          element: <AllApplications />,
        },
        {
          path: 'shortlisted',
          element: <ShortlistedCandidates />,
        },
        {
          path: 'pending',
          element: <PendingCandidates />,
        },
        {
          path: 'candidates/:candidateId',
          element: <CandidateDetailView />,
        },
        {
          path: 'interviews',
          element: <Suspense fallback={<LoadingFallback message="Loading interviews..." />}><ActiveInterviews /></Suspense>,
        },
        {
          path: 'schedule',
          element: <CreateInterview />,
        },
        {
          path: 'ai-interview-schedule',
          element: <AiInterviewSchedulePage />,
        },
        {
          path: 'calendar',
          element: <Suspense fallback={<LoadingFallback message="Loading calendar..." />}><ActiveInterviews /></Suspense>,
        },
        {
          path: 'feedback',
          element: <InterviewReportView />,
        },
        {
          path: 'messages',
          element: <Inbox />,
        },
        {
          path: 'metrics',
          element: <HiringMetrics />,
        },
        {
          path: 'help',
          element: <EmployerHelpCenter />,
        },
        {
          path: 'support',
          element: <ContactSupport />,
        },
        {
          path: 'feedback-form',
          element: <SubmitFeedback />,
        },
        {
          path: 'tutorials',
          element: <Tutorials />,
        },
        {
          path: 'billing-history',
          element: <BillingHistory />,
        },
        {
          path: 'invoices',
          element: <Invoices />,
        },
        {
          path: 'wallet',
          element: <EmployerWallet />,
        },
        {
          path: 'subscription-plans',
          element: <SubscriptionPlan />,
        },
        // {
        //   path: 'upgrade-plans',
        //   element: <UpgradePlan />,
        // },
        {
          path: 'reports',
          element: <ApplicationReports />,
        },
        {
          path: 'analytics',
          element: <EmployerAnalytics />,
        },
        {
          path: 'funnel',
          element: <FunnalChart />,
        },
        {
          path: 'settings',
          children: [
            {
              index: true,
              element: <CompanyProfile />,
            },
            {
              path: 'company-profile',
              element: <CompanyProfile />,
            },
            {
              path: 'integrations',
              element: <IntegrationSettings />,
            },
            {
              path: 'interviews',
              element: <InterviewSettings />,
            },
            {
              path: 'notifications',
              element: <NotificationSettings />,
            },
            {
              path: 'users',
              element: <UserManagement />,
            },
          ],
        },
        {
          path: 'company-profile',
          element: <CompanyProfile />,
        },
      ],
    },
    {
      path: '/employer-forgot',
      element: <EmployerForgot />,
    },
    {
      path: '/employer-signup',
      element: <EmployerSignUp />,
    },
    // ============================================================
    // SUPER ADMIN ROUTES
    // ============================================================
    {
      path: '/super-admin',
      element: <SuperAdminDashboardLayout />,
      children: [
        {
          index: true,
          element: <SuperAdminDashboard />,
        },
        {
          path: 'dashboard',
          element: <SuperAdminDashboard />,
        },
        // ============================================================
        // USER MANAGEMENT - JOBSEEKERS
        // ============================================================
        {
          path: 'users/jobseekers',
          element: <AllJobseekers />,
        },
        {
          path: 'users/jobseekers/verification',
          element: <SuperAdminVerfication />,
        },
        {
          path: 'users/jobseekers/approved',
          element: <Approved />,
        },
        {
          path: 'users/jobseekers/pending',
          element: <Pending />,
        },
        {
          path: 'users/jobseekers/hold',
          element: <OnHold />,
        },
        {
          path: 'users/jobseekers/rejected',
          element: <Rejected />,
        },
        {
          path: 'users/jobseekers/deleted',
          element: <Deleted />,
        },
        // ============================================================
        // USER MANAGEMENT - EMPLOYERS
        // ============================================================
        {
          path: 'users/employers',
          element: <AllEmployers />,
        },
        {
          path: 'users/employers/verification',
          element: <EmpVerification />,
        },
        {
          path: 'users/employers/approved',
          element: <EmpApproved />,
        },
        {
          path: 'users/employers/pending',
          element: <EmpPending />,
        },
        {
          path: 'users/employers/hold',
          element: <EmpOnHold />,
        },
        {
          path: 'users/employers/rejected',
          element: <EmpRejected />,
        },
        {
          path: 'users/employers/deleted',
          element: <EmpDeleted />,
        },
        // ============================================================
        // USER MANAGEMENT - ADMINS
        // ============================================================
        {
          path: 'users/admins',
          element: <AllAdmins />,
        },
        {
          path: 'users/admins/new',
          element: <NewAdmin />,
        },
        {
          path: 'users/admins/roles-permissions',
          element: <RolesPermissions />,
        },
        {
          path: 'users/admins/active',
          element: <ActiveAdmins />,
        },
        {
          path: 'users/admins/inactive',
          element: <InactiveAdmin />,
        },
        {
          path: 'users/admins/logs',
          element: <ActivityLogs />,
        },
        // ============================================================
        // USER MANAGEMENT - COMPANIES
        // ============================================================
        {
          path: 'companies',
          element: <AllCompanies />,
        },
        {
          path: 'companies/verification/documents',
          element: <Com_DocVerification />,
        },
        {
          path: 'companies/verification/pending',
          element: <Com_PendingApprovals />,
        },
        {
          path: 'companies/verification/approved',
          element: <Com_Approved />,
        },
        {
          path: 'companies/verification/hold',
          element: <Com_OnHold />,
        },
        {
          path: 'companies/verification/rejected',
          element: <Com_Rejected />,
        },
        {
          path: 'companies/profiles',
          element: <Com_Profiles />,
        },
        {
          path: 'companies/assign-admins',
          element: <Com_AssignAdmin />,
        },
        {
          path: 'companies/performance',
          element: <Com_Performance />,
        },
        {
          path: 'companies/compliance',
          element: <ComplianceTracking />,
        },

        // ============================================================
        // USER MANAGEMENT - AI INTERVIEW
        // ============================================================
        {
          path: 'ai-interviews/recordings',
          element: <AllRecordings />,
        },
        {
          path: 'ai-interviews/recordings/flagged',
          element: <Flagged_Interview />,
        },
        {
          path: 'ai-interviews/recordings/search',
          element: <Search_Recordings />,
        },
        {
          path: 'ai-interviews/recordings/export',
          element: <Expert_Data />,
        },
        {
          path: 'ai-interviews/fraud/detected',
          element: <DetectedCases />,
        },
        {
          path: 'ai-interviews/fraud/investigation',
          element: <InvestigationQueue />,
        },
        {
          path: 'ai-interviews/fraud/declined',
          element: <DeclinedCases />,
        },
        {
          path: 'ai-interviews/fraud/patterns',
          element: <FraudPatterns />,
        },
        {
          path: 'ai-interviews/config/templates',
          element: <InterviewTemplates />,
        },
        {
          path: 'ai-interviews/config/questions',
          element: <Question_Banks />,
        },
        {
          path: 'ai-interviews/config/model',
          element: <AI_Model_Settings />,
        },
        {
          path: 'ai-interviews/config/scoring',
          element: <Scoring />,
        },
        {
          path: 'ai-interviews/config/tuning',
          element: <PerformanceTuning />,
        },
        {
          path: 'ai-interviews/analytics/success',
          element: <SuccessRates />,
        },
        {
          path: 'ai-interviews/analytics/scores',
          element: <AverageScores />,
        },
        {
          path: 'ai-interviews/analytics/time',
          element: <TimeAnalytics />,
        },
        {
          path: 'ai-interviews/analytics/feedback',
          element: <FeedbackAnalysis />,
        },
        {
          path: 'analytics/platform/growth',
          element: <UserGrowth />,
        },
        {
          path: 'analytics/platform/engagement',
          element: <EngagementMetrics />,
        },
        {
          path: 'analytics/platform/conversions',
          element: <Conversions />,
        },
        {
          path: 'analytics/platform/retention',
          element: <Retention />,
        },
        {
          path: 'analytics/revenue/trends',
          element: <RevenueTrends />,
        },
        {
          path: 'analytics/revenue/mrr-arr',
          element: <MRRARRAnalytics />,
        },
        {
          path: 'analytics/revenue/ltv',
          element: <CustomerLTV />,
        },
        {
          path: 'analytics/revenue/churn',
          element: <Churn />,
        },
        {
          path: 'analytics/interviews/volume',
          element: <InterviewVolume />,
        },
        {
          path: 'analytics/interviews/success',
          element: <InterviewSuccessRates />,
        },
        {
          path: 'analytics/interviews/ai',
          element: <AIPerformance />,
        },
        {
          path: 'analytics/interviews/quality',
          element: <QualityMetrics />,
        },
        {
          path: 'analytics/companies/top',
          element: <TopCompanies />,
        },
        {
          path: 'analytics/companies/hiring',
          element: <HiringTrends />,
        },
        {
          path: 'analytics/companies/jobs',
          element: <JobPostings />,
        },
        {
          path: 'analytics/companies/engagement',
          element: <Engagement />,
        },
        {
          path: 'analytics/skills/demand',
          element: <InDemandSkills />,
        },
        {
          path: 'analytics/skills/growth',
          element: <SkillGrowth />,
        },
        {
          path: 'analytics/skills/industry',
          element: <IndustryTrends />,
        },
        {
          path: 'analytics/skills/gap',
          element: <SkillGapAnalysisAdmin />,
        },
        {
          path: 'analytics/custom/builder',
          element: <ReportBuilder />,
        },
        {
          path: 'analytics/custom/scheduled',
          element: <ScheduledReports />,
        },
        {
          path: 'analytics/custom/export',
          element: <ExportData />,
        },
        {
          path: 'analytics/custom/viz',
          element: <Visualizations />,
        },
        {
          path: 'security/logs/all',
          element: <AllActivity />,
        },
        {
          path: 'security/logs/admin',
          element: <AdminActions />,
        },
        {
          path: 'security/logs/user',
          element: <UserActions />,
        },
        {
          path: 'security/logs/system',
          element: <SystemEvents />,
        },
        {
          path: 'security/logs/security',
          element: <SecurityEvents />,
        },
        {
          path: 'security/retention/policies',
          element: <Policies />,
        },
        {
          path: 'payments/overview/today',
          element: <TodayTransactions />,
        },
        {
          path: 'payments/overview/week',
          element: <WeeklySummary />,
        },
        {
          path: 'payments/overview/month',
          element: <MonthlySummary />,
        },
        {
          path: 'payments/overview/year',
          element: <YearlySummary />,
        },
        {
          path: 'payments/reports/revenue',
          element: <RevenueReports />,
        },
        {
          path: 'payments/reports/analysis',
          element: <PaymentAnalysis />,
        },
        {
          path: 'payments/reports/transactions',
          element: <TransactionHistory />,
        },
        {
          path: 'payments/reports/refunds',
          element: <RefundManagement />,
        },
        {
          path: 'payments/reports/failed',
          element: <FailedPayments />,
        },
        {
          path: 'payments/plans',
          element: <SubscriptionPlans />,
        },
        {
          path: 'payments/plans/manage',
          element: <ManagePlans />,
        },
        {
          path: 'payments/plans/offers',
          element: <OffersDiscounts />,
        },
        {
          path: 'payments/plans/custom',
          element: <CustomPlans />,
        },
        {
          path: 'payments/plans/analytics',
          element: <PlanAnalytics />,
        },
        {
          path: 'payments/pending/approvals',
          element: <PendingApprovals />,
        },
        {
          path: 'payments/pending/refunds',
          element: <RefundRequests />,
        },
        {
          path: 'payments/pending/disputes',
          element: <Disputes />,
        },
        {
          path: 'payments/pending/manual',
          element: <ManualReview />,
        },
        {
          path: 'payments/gateways/config',
          element: <GatewayConfiguration />,
        },
        {
          path: 'payments/gateways/integrations',
          element: <GatewayIntegration />,
        },
        {
          path: 'payments/gateways/performance',
          element: <GatewayAnalytics />,
        },
        {
          path: 'payments/gateways/active',
          element: <ActiveGateways />,
        },
        {
          path: 'settings/global/branding',
          element: <Branding />,
        },
        {
          path: 'settings/global/colors',
          element: <ColorSchemes />,
        },
        {
          path: 'settings/global/logo',
          element: <LogoIdentity />,
        },
        {
          path: 'settings/global/emails',
          element: <EmailTemplates />,
        },
        {
          path: 'settings/policies/terms',
          element: <TermsOfService />,
        },
        {
          path: 'settings/policies/privacy',
          element: <PrivacyPolicy />,
        },
        {
          path: 'settings/policies/cookies',
          element: <CookiePolicy />,
        },
        {
          path: 'settings/policies/gdpr',
          element: <GDPR />,
        },
        {
          path: 'settings/policies/retention',
          element: <DataRetention />,
        },
        {
          path: 'settings/pricing/base',
          element: <BasePricing />,
        },
        {
          path: 'settings/pricing/regional',
          element: <RegionalPricing />,
        },
        {
          path: 'settings/pricing/discounts',
          element: <VolumeDiscounts />,
        },
        {
          path: 'settings/pricing/tax',
          element: <TaxConfiguration />,
        },
        {
          path: 'settings/ai/models',
          element: <ModelSelection />,
        },
        {
          path: 'settings/ai/thresholds',
          element: <ConfidenceThresholds />,
        },
        {
          path: 'settings/ai/duration',
          element: <DurationLimits />,
        },
        {
          path: 'settings/ai/complexity',
          element: <Complexity />,
        },
        {
          path: 'settings/ai/weights',
          element: <ScoringWeights />,
        },
        {
          path: 'settings/features/toggle',
          element: <FeatureToggle />,
        },
        {
          path: 'settings/features/beta',
          element: <BetaFeatures />,
        },
        {
          path: 'settings/features/flags',
          element: <FeatureFlags />,
        },
        {
          path: 'settings/features/ab-testing',
          element: <ABTesting />,
        },
        {
          path: 'settings/integrations/apis',
          element: <ThirdPartyAPI />,
        },
        {
          path: 'settings/integrations/webhooks',
          element: <Webhooks />,
        },
        {
          path: 'settings/integrations/sso',
          element: <SSOConfiguration />,
        },
        {
          path: 'settings/integrations/calendar',
          element: <CalendarIntegrations />,
        },

        // Wildcard route for all admin menu items
        // This handles all nested routes from the menu configuration
        {
          path: '*',
          element: <SuperAdminDashboard />,
        },
      ],
    },
    // Login routes - redirect to super admin dashboard
    {
      path: '/admin/login',
      element: <AdminLogin />,
    },
    {
      path: '/admin',
      element: <AdminLayout />,
      children: [
        {
          index: true,
          element: <AdminDashboard />,
        },
        {
          path: 'dashboard',
          element: <AdminDashboard />,
        },
      ],
    },
    {
      path: '/super-admin/login',
      element: <SuperAdminDashboardLayout />,
      children: [
        {
          index: true,
          element: <SuperAdminDashboard />,
        },
      ],
    },
    // ============================================================
    // JOBSEEKER ROUTES
    // ============================================================
    {
      path: '/app',
      element: <DashboardLayout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: 'dashboard',
          element: <Dashboard />,
        },
        {
          path: 'interview-schedule',
          element: <InterviewSchedule />,
        },
        {
          path: 'interviews',
          element: <InterviewStatus />,
        },
        {
          path: 'mock-interview',
          element: <MockInterview />,
        },
        {
          path: 'subscription',
          element: <Subscription />,
        },
        {
          path: 'verification',
          element: <DocumentVerification />,
        },
        {
          path: 'portfolio',
          element: <Portfolio />,
        },
        {
          path: 'saved-jobs',
          element: <SavedJobs />,
        },
        {
          path: 'alerts',
          element: <JobAlerts />,
        },
        {
          path: 'messages',
          element: <Messages />,
        },
        {
          path: 'application-tracker',
          element: <ApplicationTracker />,
        },
        {
          path: 'settings',
          element: <Settings />,
        },
        {
          path: 'help',
          element: <HelpCenter />,
        },
        {
          path: 'profile',
          element: <Profile />,
        },
        {
          path: 'billing-history',
          element: <JobseekerBillingHistory />,
        },
        {
          path: 'invoices',
          element: <JobseekerInvoices />,
        },
        {
          path: 'wallet',
          element: <JobseekerWallet />,
        },
        {
          path: 'resume',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading resume builder...</div>}>
              <ResumeBuild />
            </Suspense>
          ),
        },
        {
          path: 'career-insights',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading career insights...</div>}>
              <CareerInsights />
            </Suspense>
          ),
        },
        {
          path: 'ai-job-match',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading AI job matcher...</div>}>
              <AIJobMatch />
            </Suspense>
          ),
        },
        {
          path: 'resume-scan',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading resume scanner...</div>}>
              <ResumeScan />
            </Suspense>
          ),
        },
        {
          path: 'salary-insight',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading salary insights...</div>}>
              <SalaryInsight />
            </Suspense>
          ),
        },
        {
          path: 'skill-gap',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading skill gap analysis...</div>}>
              <SkillGapAnalysis />
            </Suspense>
          ),
        },
        {
          path: 'skill-analysis',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading skill analysis...</div>}>
              <SkillAnalysis />
            </Suspense>
          ),
        },
        {
          path: 'achievements',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading achievements...</div>}>
              <Achievements />
            </Suspense>
          ),
        },
        {
          path: 'career-coach',
          element: (
            <Suspense fallback={<div style={{ padding: 24 }}>Loading career coach...</div>}>
              <CareerCoach />
            </Suspense>
          ),
        },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_startTransition: true,
    },
  }
);

function App() {
  return (
    <StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <UserProvider>
          <InterviewProvider>
            <RouterProvider router={router} />
          </InterviewProvider>
        </UserProvider>
      </ThemeProvider>
    </StrictMode>
  );
}

export default App;
