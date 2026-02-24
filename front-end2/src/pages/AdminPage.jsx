import React from 'react';
import AuditLogs from '../components/admin/AuditLogs';
import styles from './AdminPage.module.css';

const AdminPage = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Admin Console</h1>
            
            <div className={styles.actions}>
                <button className={styles.actionButton}>Apply Interest to All</button>
            </div>

            <AuditLogs />
        </div>
    );
};

export default AdminPage;
