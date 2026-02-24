import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';
import styles from './ModalForm.module.css';

const LoginModal = ({ isOpen, onClose }) => {
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email || !password) {
            addToast("Please fill in all fields", "error");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
            });

            if (response.data.success) {
                localStorage.setItem('token', response.data.access_token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                addToast("Login successful!", "success");
                onClose();
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Login error:", error);
            const errorMessage = error.response?.data?.error || "Invalid credentials";
            addToast(errorMessage, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Sign In">
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label className={styles.label}>Email Address</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={styles.input} 
                        placeholder="you@example.com"
                        autoFocus
                    />
                </div>
                
                <div className={styles.field}>
                    <label className={styles.label}>Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={styles.input} 
                        placeholder="••••••••"
                    />
                </div>

                <div className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default LoginModal;
