import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';

import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import Toast from './components/layout/Toast';
import LoginModal from './modals/LoginModal';
import RegisterModal from './modals/RegisterModal';
import { ToastProvider } from './context/ToastContext';
import styles from './App.module.css';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <ToastProvider>
      <Router>
        <div className={styles.appContainer}>
          <Navbar 
            onOpenLogin={() => setIsLoginOpen(true)} 
            // Register might be triggered from Navbar too later
          />
          <main className={styles.mainContent}>
            <Routes>
              <Route path="/" element={<HomePage onOpenRegister={() => setIsRegisterOpen(true)} />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toast />
          <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
          <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
