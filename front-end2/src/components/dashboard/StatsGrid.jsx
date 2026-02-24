import React from 'react';
import { User, Wallet, CheckCircle2 } from 'lucide-react';
import styles from './StatsGrid.module.css';

const StatsGrid = () => {
    // Mock data based on requirement: Account holder, Total Balance, Verification Status
    const userStats = {
        holderName: "test101",
        totalBalance: "$124,592.00",
        verificationStatus: "verified"
    };

    return (
        <div className={styles.statsRow}>
            {/* Account Holder Card */}
            <div className={styles.statItem}>
                <div className={styles.iconBox}>
                    <User size={32} strokeWidth={1.5} color="white" />
                </div>
                <div className={styles.content}>
                    <span className={styles.label}>Account Holder</span>
                    <span className={styles.value}>{userStats.holderName}</span>
                </div>
            </div>

            {/* Total Balance Card */}
            <div className={styles.statItem}>
                <div className={styles.iconBox}>
                    <Wallet size={32} strokeWidth={1.5} color="white" />
                </div>
                <div className={styles.content}>
                    <span className={styles.label}>Total Balance</span>
                    <span className={styles.value}>{userStats.totalBalance}</span>
                </div>
            </div>

            {/* Status Card */}
            <div className={styles.statItem}>
                 <div className={styles.iconBox}>
                    <CheckCircle2 size={32} strokeWidth={1.5} color="white" />
                </div>
                <div className={styles.content}>
                    <span className={styles.label}>Verification Status</span>
                    <span className={styles.value}>
                        {userStats.verificationStatus}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default StatsGrid;
