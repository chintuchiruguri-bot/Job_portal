/**
 * ============================================================
 * 🔌 GATEWAY INTEGRATION - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive gateway integration management with:
 * - Integration status tracking
 * - Step-by-step setup guides
 * - Code snippets & examples
 * - SDK downloads
 * - API documentation
 * - Integration testing
 * - Sample transactions
 * - Webhook testing
 * - Troubleshooting guides
 * - Developer resources
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Stepper, Step, StepLabel, StepContent, List, ListItem, ListItemIcon,
  ListItemText, Accordion, AccordionSummary, AccordionDetails,
  TextField, InputAdornment, Switch, FormControlLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  IntegrationInstructions, Code, CloudDownload, CheckCircle,
  Cancel, Schedule, PlayArrow, Refresh, ContentCopy,
  Description, Terminal, Webhook, Api, BugReport,
  School, MenuBook, VideoLibrary, Forum, Support,
  CheckCircleOutline, RadioButtonUnchecked, ExpandMore,
  Settings, Speed, Security, Psychology, Assessment,
  Link, GitHub, Language, Extension, Book,
  InsertDriveFile, FolderZip, VerifiedUser,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  background: { default: '#0a0a0f', paper: '#1a1a2e', secondary: '#16162a' },
  border: { main: 'rgba(255,255,255,0.1)', light: 'rgba(255,255,255,0.05)' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

// Styled Components
const PageContainer = styled(Box)({
  minHeight: '100vh',
  background: COLORS.background.default,
  padding: '24px 0',
});

const PageHeader = styled(Box)({
  background: `linear-gradient(135deg, ${COLORS.background.paper} 0%, ${COLORS.background.secondary} 100%)`,
  borderRadius: RADIUS.xl,
  padding: '32px',
  marginBottom: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: color,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const CodeBlock = styled(Paper)({
  background: '#1e1e1e',
  borderRadius: RADIUS.md,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  fontFamily: 'Monaco, Consolas, "Courier New", monospace',
  fontSize: '0.875rem',
  color: '#d4d4d4',
  overflowX: 'auto',
  position: 'relative',
});

const PrimaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.primary.main, 0.3)}` },
});

const SecondaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  color: '#fff',
  border: `2px solid ${COLORS.border.main}`,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
});

// Mock Integration Data
const INTEGRATION_METRICS = {
  integratedGateways: { value: 5, change: 25.0, trend: 'up' },
  activeSDKs: { value: 8, change: 14.3, trend: 'up' },
  testTransactions: { value: 1247, change: 32.5, trend: 'up' },
  documentationViews: { value: 3456, change: 18.7, trend: 'up' },
};

const INTEGRATION_STEPS = {
  stripe: [
    {
      label: 'Install SDK',
      description: 'Install the Stripe SDK for your platform',
      code: 'npm install stripe',
      completed: true,
    },
    {
      label: 'Configure API Keys',
      description: 'Add your Stripe API keys to environment variables',
      code: 'STRIPE_SECRET_KEY=sk_live_...\nSTRIPE_PUBLISHABLE_KEY=pk_live_...',
      completed: true,
    },
    {
      label: 'Initialize Client',
      description: 'Create a Stripe client instance',
      code: 'const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);',
      completed: true,
    },
    {
      label: 'Create Payment Intent',
      description: 'Set up a payment intent for transactions',
      code: 'const paymentIntent = await stripe.paymentIntents.create({\n  amount: 2000,\n  currency: "inr",\n  payment_method_types: ["card"],\n});',
      completed: false,
    },
    {
      label: 'Handle Webhooks',
      description: 'Configure webhook endpoints for events',
      code: 'app.post("/webhook", (req, res) => {\n  const sig = req.headers["stripe-signature"];\n  const event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);\n  // Handle event\n});',
      completed: false,
    },
  ],
  razorpay: [
    {
      label: 'Install SDK',
      description: 'Install the Razorpay SDK',
      code: 'npm install razorpay',
      completed: true,
    },
    {
      label: 'Configure Credentials',
      description: 'Set up API key and secret',
      code: 'RAZORPAY_KEY_ID=rzp_live_...\nRAZORPAY_KEY_SECRET=...',
      completed: true,
    },
    {
      label: 'Initialize Instance',
      description: 'Create Razorpay instance',
      code: 'const Razorpay = require("razorpay");\nconst instance = new Razorpay({\n  key_id: process.env.RAZORPAY_KEY_ID,\n  key_secret: process.env.RAZORPAY_KEY_SECRET,\n});',
      completed: false,
    },
    {
      label: 'Create Order',
      description: 'Generate payment order',
      code: 'const order = await instance.orders.create({\n  amount: 50000,\n  currency: "INR",\n  receipt: "receipt_order_74394",\n});',
      completed: false,
    },
    {
      label: 'Verify Payment',
      description: 'Verify payment signature',
      code: 'const crypto = require("crypto");\nconst hmac = crypto.createHmac("sha256", secret);\nhmac.update(orderId + "|" + paymentId);\nconst generated = hmac.digest("hex");',
      completed: false,
    },
  ],
};

const SDK_DOWNLOADS = [
  {
    name: 'Node.js SDK',
    language: 'JavaScript',
    version: 'v14.2.0',
    size: '2.3 MB',
    downloads: 125000,
    icon: '📦',
    platforms: ['Stripe', 'Razorpay', 'PayPal'],
  },
  {
    name: 'Python SDK',
    language: 'Python',
    version: 'v5.8.0',
    size: '1.8 MB',
    downloads: 98000,
    icon: '🐍',
    platforms: ['Stripe', 'Razorpay'],
  },
  {
    name: 'PHP SDK',
    language: 'PHP',
    version: 'v9.4.0',
    size: '1.5 MB',
    downloads: 76000,
    icon: '🐘',
    platforms: ['Stripe', 'Razorpay', 'Paytm'],
  },
  {
    name: 'Ruby SDK',
    language: 'Ruby',
    version: 'v7.1.0',
    size: '1.2 MB',
    downloads: 54000,
    icon: '💎',
    platforms: ['Stripe', 'PayPal'],
  },
  {
    name: 'Java SDK',
    language: 'Java',
    version: 'v22.15.0',
    size: '3.1 MB',
    downloads: 112000,
    icon: '☕',
    platforms: ['Stripe', 'Razorpay'],
  },
  {
    name: 'Android SDK',
    language: 'Kotlin/Java',
    version: 'v20.1.1',
    size: '4.5 MB',
    downloads: 89000,
    icon: '🤖',
    platforms: ['Stripe', 'Razorpay', 'Paytm'],
  },
  {
    name: 'iOS SDK',
    language: 'Swift',
    version: 'v23.0.0',
    size: '5.2 MB',
    downloads: 95000,
    icon: '🍎',
    platforms: ['Stripe', 'Razorpay'],
  },
  {
    name: 'React Native SDK',
    language: 'JavaScript',
    version: 'v0.38.0',
    size: '2.8 MB',
    downloads: 67000,
    icon: '⚛️',
    platforms: ['Stripe', 'Razorpay'],
  },
];

const CODE_EXAMPLES = [
  {
    title: 'Create Payment',
    language: 'JavaScript',
    gateway: 'Stripe',
    code: `// Initialize Stripe
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Create a payment intent
const paymentIntent = await stripe.paymentIntents.create({
  amount: 2000,
  currency: 'inr',
  payment_method_types: ['card'],
  metadata: {
    orderId: 'order_123',
  },
});

// Return client secret to frontend
res.json({ clientSecret: paymentIntent.client_secret });`,
  },
  {
    title: 'Verify Payment',
    language: 'JavaScript',
    gateway: 'Razorpay',
    code: `// Verify Razorpay signature
const crypto = require('crypto');

const verifyPayment = (orderId, paymentId, signature) => {
  const body = orderId + "|" + paymentId;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');
  
  return expectedSignature === signature;
};

// Usage
if (verifyPayment(orderId, paymentId, signature)) {
  // Payment verified successfully
  await updateOrderStatus(orderId, 'paid');
}`,
  },
  {
    title: 'Handle Webhook',
    language: 'JavaScript',
    gateway: 'Stripe',
    code: `// Webhook endpoint
app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(\`Webhook Error: \${err.message}\`);
  }
  
  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handleSuccessfulPayment(paymentIntent);
      break;
    case 'payment_intent.payment_failed':
      await handleFailedPayment(event.data.object);
      break;
  }
  
  res.json({received: true});
});`,
  },
  {
    title: 'Refund Payment',
    language: 'JavaScript',
    gateway: 'Stripe',
    code: `// Process a refund
const refund = await stripe.refunds.create({
  payment_intent: 'pi_1234567890',
  amount: 1000, // Partial refund (optional)
  reason: 'requested_by_customer',
  metadata: {
    refundId: 'ref_123',
  },
});

// Check refund status
if (refund.status === 'succeeded') {
  await updateOrderStatus(orderId, 'refunded');
}`,
  },
];

const TROUBLESHOOTING_GUIDES = [
  {
    issue: 'Payment Intent Creation Failed',
    severity: 'high',
    causes: [
      'Invalid API key',
      'Insufficient permissions',
      'Invalid currency code',
      'Amount below minimum threshold',
    ],
    solutions: [
      'Verify API keys are correctly set',
      'Check account permissions',
      'Use supported currency codes',
      'Ensure amount meets minimum requirements',
    ],
  },
  {
    issue: 'Webhook Not Receiving Events',
    severity: 'medium',
    causes: [
      'Incorrect webhook URL',
      'Firewall blocking requests',
      'Invalid webhook secret',
      'SSL certificate issues',
    ],
    solutions: [
      'Verify webhook URL in gateway dashboard',
      'Allow gateway IPs in firewall',
      'Update webhook secret in environment',
      'Ensure valid SSL certificate',
    ],
  },
  {
    issue: '3D Secure Authentication Failed',
    severity: 'medium',
    causes: [
      'Card not enrolled for 3DS',
      'Bank declined authentication',
      'Timeout during authentication',
    ],
    solutions: [
      'Request customer use different card',
      'Contact card issuing bank',
      'Increase timeout configuration',
    ],
  },
  {
    issue: 'High Payment Failure Rate',
    severity: 'high',
    causes: [
      'Insufficient funds',
      'Bank restrictions',
      'Expired cards',
      'Geographic restrictions',
    ],
    solutions: [
      'Implement retry logic',
      'Offer alternative payment methods',
      'Enable smart routing',
      'Configure regional gateways',
    ],
  },
];

const DEVELOPER_RESOURCES = [
  {
    category: 'Documentation',
    icon: <Book />,
    color: COLORS.primary.main,
    items: [
      { name: 'API Reference', url: '#', type: 'External' },
      { name: 'Integration Guides', url: '#', type: 'Internal' },
      { name: 'Best Practices', url: '#', type: 'Internal' },
      { name: 'Migration Guide', url: '#', type: 'Internal' },
    ],
  },
  {
    category: 'Testing Tools',
    icon: <BugReport />,
    color: COLORS.warning.main,
    items: [
      { name: 'Sandbox Environment', url: '#', type: 'Tool' },
      { name: 'Test Card Numbers', url: '#', type: 'Resource' },
      { name: 'Webhook Tester', url: '#', type: 'Tool' },
      { name: 'API Explorer', url: '#', type: 'Tool' },
    ],
  },
  {
    category: 'Support',
    icon: <Support />,
    color: COLORS.success.main,
    items: [
      { name: 'Developer Forum', url: '#', type: 'Community' },
      { name: 'Stack Overflow', url: '#', type: 'External' },
      { name: 'Submit Ticket', url: '#', type: 'Support' },
      { name: 'Live Chat', url: '#', type: 'Support' },
    ],
  },
  {
    category: 'Learning',
    icon: <School />,
    color: COLORS.info.main,
    items: [
      { name: 'Video Tutorials', url: '#', type: 'Video' },
      { name: 'Code Samples', url: '#', type: 'Code' },
      { name: 'Webinars', url: '#', type: 'Video' },
      { name: 'Certification', url: '#', type: 'Course' },
    ],
  },
];

// Main Component
const GatewayIntegration = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedGateway, setSelectedGateway] = useState('stripe');
  const [activeStep, setActiveStep] = useState(0);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setSnackbar({ open: true, message: 'Code copied to clipboard', severity: 'success' });
  };

  const handleDownloadSDK = (sdk) => {
    setSnackbar({ open: true, message: `Downloading ${sdk.name}...`, severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Integration data refreshed', severity: 'success' });
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <IntegrationInstructions sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Gateway Integration
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Integrate and test payment gateway connections
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />}>
                  Download SDK
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Integrated Gateways', 
              data: INTEGRATION_METRICS.integratedGateways, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Active SDKs', 
              data: INTEGRATION_METRICS.activeSDKs, 
              icon: <Extension />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Test Transactions', 
              data: INTEGRATION_METRICS.testTransactions, 
              icon: <PlayArrow />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Documentation Views', 
              data: INTEGRATION_METRICS.documentationViews, 
              icon: <MenuBook />, 
              color: COLORS.info.main,
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <Chip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                    size="small"
                    sx={{ 
                      background: metric.data.trend === 'up' ? COLORS.success.bg : COLORS.error.bg,
                      color: metric.data.trend === 'up' ? COLORS.success.main : COLORS.error.main,
                      fontWeight: 700,
                    }}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {metric.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              borderBottom: `1px solid ${COLORS.border.main}`,
              '& .MuiTab-root': { color: COLORS.text.tertiary, textTransform: 'none', fontWeight: 600 },
              '& .Mui-selected': { color: COLORS.primary.main },
            }}
          >
            <Tab label="Setup Guides" />
            <Tab label="Code Examples" />
            <Tab label="SDK Downloads" />
            <Tab label="Troubleshooting" />
          </Tabs>

          {/* Setup Guides Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Gateway Selector */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography sx={{ color: COLORS.text.tertiary }}>
                    Select Gateway:
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    {['stripe', 'razorpay'].map((gateway) => (
                      <Chip
                        key={gateway}
                        label={gateway.charAt(0).toUpperCase() + gateway.slice(1)}
                        onClick={() => setSelectedGateway(gateway)}
                        sx={{
                          background: selectedGateway === gateway ? COLORS.primary.main : COLORS.background.secondary,
                          color: '#fff',
                          fontWeight: 700,
                          cursor: 'pointer',
                          '&:hover': { background: selectedGateway === gateway ? COLORS.primary.dark : COLORS.background.paper },
                        }}
                      />
                    ))}
                  </Stack>
                </Stack>

                {/* Integration Steps */}
                <GlassCard>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      {selectedGateway.charAt(0).toUpperCase() + selectedGateway.slice(1)} Integration Steps
                    </Typography>

                    <Stepper activeStep={activeStep} orientation="vertical">
                      {INTEGRATION_STEPS[selectedGateway].map((step, index) => (
                        <Step key={index}>
                          <StepLabel
                            StepIconComponent={() => (
                              step.completed ? 
                                <CheckCircleOutline sx={{ color: COLORS.success.main }} /> : 
                                <RadioButtonUnchecked sx={{ color: COLORS.text.tertiary }} />
                            )}
                            sx={{
                              '& .MuiStepLabel-label': { color: '#fff', fontWeight: 600 },
                            }}
                          >
                            {step.label}
                          </StepLabel>
                          <StepContent>
                            <Typography sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                              {step.description}
                            </Typography>
                            <CodeBlock>
                              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                <pre style={{ margin: 0, flex: 1 }}>
                                  <code>{step.code}</code>
                                </pre>
                                <Tooltip title="Copy Code">
                                  <IconButton
                                    size="small"
                                    onClick={() => handleCopyCode(step.code)}
                                    sx={{ color: COLORS.primary.main }}
                                  >
                                    <ContentCopy sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              </Stack>
                            </CodeBlock>
                            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                              <Button
                                size="small"
                                onClick={() => setActiveStep(index + 1)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                {index === INTEGRATION_STEPS[selectedGateway].length - 1 ? 'Finish' : 'Continue'}
                              </Button>
                              {index > 0 && (
                                <Button
                                  size="small"
                                  onClick={() => setActiveStep(index - 1)}
                                  sx={{ color: COLORS.text.tertiary }}
                                >
                                  Back
                                </Button>
                              )}
                            </Stack>
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>

                    {activeStep === INTEGRATION_STEPS[selectedGateway].length && (
                      <Paper sx={{ p: 3, mt: 3, background: COLORS.success.bg, border: `1px solid ${COLORS.success.main}` }}>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700, mb: 1 }}>
                          🎉 Integration Complete!
                        </Typography>
                        <Typography sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                          Your {selectedGateway} integration is now set up. Test it with a sample transaction.
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <PrimaryButton startIcon={<PlayArrow />} size="small">
                            Test Integration
                          </PrimaryButton>
                          <Button
                            size="small"
                            onClick={() => setActiveStep(0)}
                            sx={{ color: COLORS.primary.main }}
                          >
                            Reset Steps
                          </Button>
                        </Stack>
                      </Paper>
                    )}
                  </Box>
                </GlassCard>

                {/* Quick Links */}
                <Grid container spacing={2}>
                  {[
                    { icon: <Description />, label: 'API Documentation', color: COLORS.primary.main },
                    { icon: <Webhook />, label: 'Webhook Guide', color: COLORS.warning.main },
                    { icon: <VerifiedUser />, label: 'Security Best Practices', color: COLORS.success.main },
                    { icon: <BugReport />, label: 'Testing Guide', color: COLORS.error.main },
                  ].map((link, i) => (
                    <Grid item xs={6} md={3} key={i}>
                      <Paper
                        sx={{
                          p: 2,
                          background: COLORS.background.secondary,
                          border: `1px solid ${COLORS.border.main}`,
                          borderRadius: RADIUS.lg,
                          textAlign: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            borderColor: link.color,
                          },
                        }}
                      >
                        <Avatar sx={{ width: 48, height: 48, background: alpha(link.color, 0.15), color: link.color, margin: '0 auto', mb: 1 }}>
                          {link.icon}
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {link.label}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Code Examples Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Code Examples & Snippets
              </Typography>

              <Grid container spacing={3}>
                {CODE_EXAMPLES.map((example, i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <GlassCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Box sx={{ p: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {example.title}
                            </Typography>
                            <Stack direction="row" spacing={1}>
                              <Chip 
                                label={example.language}
                                size="small"
                                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontSize: '0.7rem' }}
                              />
                              <Chip 
                                label={example.gateway}
                                size="small"
                                sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontSize: '0.7rem' }}
                              />
                            </Stack>
                          </Box>
                          <Tooltip title="Copy Code">
                            <IconButton
                              onClick={() => handleCopyCode(example.code)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              <ContentCopy />
                            </IconButton>
                          </Tooltip>
                        </Stack>

                        <CodeBlock>
                          <pre style={{ margin: 0 }}>
                            <code>{example.code}</code>
                          </pre>
                        </CodeBlock>
                      </Box>
                    </GlassCard>
                  </Grid>
                ))}
              </Grid>

              {/* Additional Resources */}
              <Box sx={{ mt: 4 }}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Need More Examples?</AlertTitle>
                  Check out our complete code repository on GitHub with examples in 10+ programming languages.
                  <Button startIcon={<GitHub />} sx={{ color: COLORS.info.main, mt: 1 }}>
                    View on GitHub
                  </Button>
                </Alert>
              </Box>
            </Box>
          )}

          {/* SDK Downloads Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                SDK & Library Downloads
              </Typography>

              <Grid container spacing={3}>
                {SDK_DOWNLOADS.map((sdk, i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <Paper
                      sx={{
                        p: 3,
                        background: COLORS.background.secondary,
                        border: `1px solid ${COLORS.border.main}`,
                        borderRadius: RADIUS.lg,
                        animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="flex-start">
                        <Avatar sx={{ width: 56, height: 56, fontSize: '2rem', background: alpha(COLORS.primary.main, 0.15) }}>
                          {sdk.icon}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                            {sdk.name}
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                            <Chip 
                              label={sdk.version}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontSize: '0.7rem' }}
                            />
                            <Chip 
                              label={sdk.size}
                              size="small"
                              sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontSize: '0.7rem' }}
                            />
                          </Stack>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
                            {sdk.platforms.map((platform, idx) => (
                              <Chip
                                key={idx}
                                label={platform}
                                size="small"
                                sx={{ background: COLORS.background.paper, color: COLORS.text.tertiary, fontSize: '0.65rem', height: 20 }}
                              />
                            ))}
                          </Stack>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {sdk.downloads.toLocaleString()} downloads
                            </Typography>
                            <Button
                              size="small"
                              startIcon={<CloudDownload />}
                              onClick={() => handleDownloadSDK(sdk)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              Download
                            </Button>
                          </Stack>
                        </Box>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              {/* Installation Instructions */}
              <Box sx={{ mt: 4 }}>
                <GlassCard>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                      Installation Instructions
                    </Typography>
                    
                    <Stack spacing={2}>
                      {[
                        { package: 'npm', command: 'npm install stripe razorpay' },
                        { package: 'yarn', command: 'yarn add stripe razorpay' },
                        { package: 'pip', command: 'pip install stripe razorpay' },
                        { package: 'composer', command: 'composer require stripe/stripe-php razorpay/razorpay' },
                      ].map((install, i) => (
                        <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                                {install.package.toUpperCase()}
                              </Typography>
                              <Typography sx={{ color: '#fff', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                                {install.command}
                              </Typography>
                            </Box>
                            <Tooltip title="Copy Command">
                              <IconButton
                                size="small"
                                onClick={() => handleCopyCode(install.command)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <ContentCopy />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </Box>
                </GlassCard>
              </Box>
            </Box>
          )}

          {/* Troubleshooting Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Common Issues & Solutions
              </Typography>

              <Stack spacing={2}>
                {TROUBLESHOOTING_GUIDES.map((guide, i) => (
                  <Accordion
                    key={i}
                    sx={{
                      background: COLORS.background.secondary,
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                      '&:before': { display: 'none' },
                    }}
                  >
                    <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Chip
                          label={guide.severity}
                          size="small"
                          sx={{
                            background: guide.severity === 'high' ? COLORS.error.bg : COLORS.warning.bg,
                            color: guide.severity === 'high' ? COLORS.error.main : COLORS.warning.main,
                            textTransform: 'uppercase',
                            fontWeight: 700,
                          }}
                        />
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {guide.issue}
                        </Typography>
                      </Stack>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <Typography variant="subtitle2" sx={{ color: COLORS.warning.main, mb: 1.5, fontWeight: 700 }}>
                            Possible Causes:
                          </Typography>
                          <List dense>
                            {guide.causes.map((cause, idx) => (
                              <ListItem key={idx}>
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                  <Cancel sx={{ color: COLORS.error.main, fontSize: 18 }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={cause}
                                  sx={{ '& .MuiListItemText-primary': { color: COLORS.text.tertiary, fontSize: '0.875rem' } }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="subtitle2" sx={{ color: COLORS.success.main, mb: 1.5, fontWeight: 700 }}>
                            Solutions:
                          </Typography>
                          <List dense>
                            {guide.solutions.map((solution, idx) => (
                              <ListItem key={idx}>
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 18 }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={solution}
                                  sx={{ '& .MuiListItemText-primary': { color: COLORS.text.tertiary, fontSize: '0.875rem' } }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Grid>
                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>

              {/* Developer Resources */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                  Developer Resources
                </Typography>
                <Grid container spacing={3}>
                  {DEVELOPER_RESOURCES.map((resource, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                          <Avatar sx={{ width: 40, height: 40, background: alpha(resource.color, 0.15), color: resource.color }}>
                            {resource.icon}
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {resource.category}
                          </Typography>
                        </Stack>
                        <Stack spacing={1}>
                          {resource.items.map((item, idx) => (
                            <Stack
                              key={idx}
                              direction="row"
                              justifyContent="space-between"
                              alignItems="center"
                              sx={{
                                p: 1.5,
                                background: COLORS.background.paper,
                                borderRadius: RADIUS.sm,
                                cursor: 'pointer',
                                '&:hover': { background: COLORS.background.default },
                              }}
                            >
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {item.name}
                              </Typography>
                              <Chip
                                label={item.type}
                                size="small"
                                sx={{
                                  background: COLORS.primary.bg,
                                  color: COLORS.primary.main,
                                  fontSize: '0.7rem',
                                  height: 20,
                                }}
                              />
                            </Stack>
                          ))}
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          )}
        </GlassCard>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default GatewayIntegration;