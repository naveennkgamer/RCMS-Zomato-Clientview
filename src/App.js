
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import DashboardPage from './pages/DashboardPage';
import CashPickupPage from './pages/CashPickupPage ';
import CustomerMaster from './pages/CustomerMaster';
import LoginPage from './pages/LoginPage';
import CaptchaPages from './pages/CaptchaPages';
import OtpPage from './pages/otppage';
import PrintPage from './pages/PrintPage';
import Staffprintpage from './pages/Staffprintpage';
import StaffDashboardPage from './pages/StaffDashboard';
import StaffviewCurrentevent from './pages/StaffviewCurrentevent';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('isDarkMode') === 'true';
  });

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('isDarkMode', isDarkMode);
  }, [isDarkMode]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/CaptchaPages" element={<CaptchaPages />} />
        <Route path="/OtpPage" element={<OtpPage />} />
        <Route path="/dashboard" element={<DashboardPage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/CashPickupPage" element={<CashPickupPage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/customer-master" element={<CustomerMaster isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/customer-master/PrintPage" element={<PrintPage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/StaffDashboardPage" element={<StaffDashboardPage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/StaffDashboardPage/Currentevent" element={<StaffviewCurrentevent isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path="/StaffDashboardPage/Currentevent/Staffprintpage" element={<Staffprintpage isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />

      </Routes>
    </Router>
  );
}

export default App;
