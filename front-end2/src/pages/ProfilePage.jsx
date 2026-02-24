import React, { useState } from 'react';
import styles from './ProfilePage.module.css';

const ProfilePage = () => {
    const [name, setName] = useState('Alex Morgan');
    const [email, setEmail] = useState('alex@example.com');
    const [password, setPassword] = useState('');

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Profile</h1>
            <div className={styles.card}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Full Name</label>
                    <input 
                        className={styles.input} 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                    />
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Email Address</label>
                    <input 
                        className={styles.input} 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                    />
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>New Password</label>
                    <input 
                        className={styles.input} 
                        type="password" 
                        placeholder="••••••••" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>
                <button className={styles.button}>Save Changes</button>
            </div>
        </div>
    );
};

export default ProfilePage;