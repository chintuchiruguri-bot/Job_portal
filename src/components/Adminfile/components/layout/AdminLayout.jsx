// src/admin/components/layout/AdminLayout.jsx

import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import { adminTheme } from '../../constants/adminTheme';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: adminTheme.background.default,
      }}
    >
      {/* Sidebar */}
      <AdminSidebar open={sidebarOpen} onClose={handleSidebarToggle} />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin 0.3s ease',
        }}
      >
        {/* Header */}
        <AdminHeader onMenuToggle={handleSidebarToggle} sidebarOpen={sidebarOpen} />

        {/* Page Content */}
        <Box
          sx={{
            flexGrow: 1,
            mt: `${adminTheme.header.height}px`,
            p: { xs: 2, sm: 3, md: 4 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;