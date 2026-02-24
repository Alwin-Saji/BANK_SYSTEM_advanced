import React, { useState } from 'react';
import styles from './AuditLogs.module.css';

const AuditLogs = () => {
    const [logs] = useState([
        { id: 1, action: "User Login", user: "alex_morgan", time: "10:45 AM", status: "Success" },
        { id: 2, action: "Transfer", user: "alex_morgan", time: "11:20 AM", status: "Success" },
        { id: 3, action: "Failed Login", user: "unknown", time: "11:25 AM", status: "Failed" },
    ]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Audit Logs</h3>
                <button className={styles.refreshButton}>Refresh Logs</button>
            </div>
            <div className={styles.list}>
                {logs.map(log => (
                    <div key={log.id} className={styles.logItem}>
                        <div className={styles.logDetails}>
                            <span className={styles.action}>{log.action}</span>
                            <span className={styles.meta}>{log.user} • {log.time}</span>
                        </div>
                        <span className={`${styles.status} ${styles[log.status.toLowerCase()]}`}>
                            {log.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AuditLogs;
