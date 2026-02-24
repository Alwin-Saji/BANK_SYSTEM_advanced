import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search, Settings, Plus } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import StatsGrid from '../components/dashboard/StatsGrid';
import AccountList from '../components/dashboard/AccountList';
import QuickTransfer from '../components/dashboard/QuickTransfer';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import AddAccountModal from '../modals/AddAccountModal';
import Button from '../components/common/Button';
import styles from './DashboardPage.module.css';

const DashboardPage = () => {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
    
    const currentDate = new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            addToast(`Searching for "${e.target.value}"...`, 'info');
        }
    };

    const handleNotifications = () => {
        addToast("No new notifications", 'info');
    };

    const handleSettings = () => {
        navigate('/profile');
    };

    const handleAddAccount = () => {
        setIsAddAccountOpen(true);
    };

    const handleUpgrade = () => {
        addToast("Redirecting to premium plans...", 'info');
    };

    return (
        <div className={styles.dashboardContainer}>
             <AddAccountModal 
                isOpen={isAddAccountOpen} 
                onClose={() => setIsAddAccountOpen(false)} 
            />

            {/* Header Section */}
            <div className={styles.header}>
                <div className={styles.welcomeSection}>
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className={styles.greetingTitle}>Welcome back, <span className={styles.username}>Test User</span></h1>
                        <p className={styles.date}>{currentDate}</p>
                    </motion.div>
                </div>
                
                <div className={styles.actions}>
                    <div className={styles.searchBar}>
                        <Search size={18} className={styles.searchIcon} />
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            onKeyDown={handleSearch}
                        />
                    </div>
                    <Button variant="outline" className={styles.iconBtn} onClick={handleNotifications}>
                        <Bell size={20} />
                    </Button>
                    <Button variant="outline" className={styles.iconBtn} onClick={handleSettings}>
                        <Settings size={20} />
                    </Button>
                </div>
            </div>

            {/* Main Stats Area */}
            <div className={styles.statsSection}>
                <StatsGrid />
            </div>

            {/* Content Grid */}
            <div className={styles.gridContainer}>
                {/* Left Column (Main Content) */}
                <div className={styles.mainColumn}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>My Accounts</h2>
                        <Button 
                            variant="text" 
                            size="sm" 
                            className={styles.addButton}
                            onClick={handleAddAccount}
                        >
                            <Plus size={16} /> Add New
                        </Button>
                    </div>
                    <div className={styles.accountsWrapper}>
                        <AccountList />
                    </div>
                    
                    <div className={styles.sectionHeader} style={{ marginTop: '2rem' }}>
                        <h2 className={styles.sectionTitle}>Recent Transactions</h2>
                    </div>
                    <RecentTransactions />
                </div>

                {/* Right Column (Sidebar) */}
                <div className={styles.sideColumn}>
                    <QuickTransfer />

                    <div className={styles.promoCard}>
                        <div className={styles.promoContent}>
                            <h3>Get Premium</h3>
                            <p>Unlock exclusive features and lower fees.</p>
                            <Button variant="primary" size="sm" onClick={handleUpgrade}>Upgrade Now</Button>
                        </div>
                        <div className={styles.promoBlob}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
