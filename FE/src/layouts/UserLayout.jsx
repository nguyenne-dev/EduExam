import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export const UserLayout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <a href="#main-content" className="skip-link">
        Bỏ qua tới nội dung chính
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ flex: 1, paddingTop: '20px' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;
