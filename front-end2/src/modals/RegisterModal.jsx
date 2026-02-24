import React, { useState } from 'react';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';
import styles from './ModalForm.module.css';

const RegisterModal = ({ isOpen, onClose }) => {
    const { addToast } = useToast();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        taxId: '',
        documentType: 'id_card',
        documentNumber: ''
    });

    const [createdAccount, setCreatedAccount] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.fullName || !formData.email || !formData.taxId) {
            addToast("Please complete all required fields", "warning");
            return;
        }

        // Mock registration
        const accountId = `ACCT-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(7).toUpperCase()}`;
        const userId = `USER-${Math.floor(100000 + Math.random() * 900000)}`;

        setCreatedAccount({ accountId, userId });
        addToast("Registration Successful! Welcome to Nexus Bank.", "success");
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        addToast("Copied to clipboard", "info");
    };

    const handleClose = () => {
        setCreatedAccount(null);
        setFormData({
            fullName: '',
            email: '',
            taxId: '',
            documentType: 'id_card',
            documentNumber: ''
        });
        onClose();
    };

    if (createdAccount) {
        return (
            <Modal isOpen={isOpen} onClose={handleClose} title="Welcome Aboard!">
                <div className={styles.successState}>
                    <p className={styles.successText}>Your account has been created successfully.</p>
                    
                    <div className={styles.credentialBox}>
                        <div className={styles.credential}>
                            <span className={styles.credentialLabel}>User ID</span>
                            <div className={styles.credentialValue}>
                                <code>{createdAccount.userId}</code>
                                <Button size="sm" variant="ghost" onClick={() => handleCopy(createdAccount.userId)}>Copy</Button>
                            </div>
                        </div>
                        
                        <div className={styles.credential}>
                            <span className={styles.credentialLabel}>Account ID</span>
                            <div className={styles.credentialValue}>
                                <code>{createdAccount.accountId}</code>
                                <Button size="sm" variant="ghost" onClick={() => handleCopy(createdAccount.accountId)}>Copy</Button>
                            </div>
                        </div>
                    </div>

                    <Button className={styles.fullWidthBtn} onClick={handleClose}>
                        Access Dashboard
                    </Button>
                </div>
            </Modal>
        );
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Join Nexus Bank">
            <form onSubmit={handleSubmit} className={styles.form} autoComplete="off">
                <div className={styles.field}>
                    <label className={styles.label}>Full Name</label>
                    <input 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={styles.input} 
                        placeholder="John Doe" 
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Email Address</label>
                    <input 
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={styles.input} 
                        placeholder="john@example.com" 
                    />
                </div>

                <div className={styles.row}>
                    <div className={styles.field}>
                        <label className={styles.label}>Tax ID</label>
                        <input 
                            name="taxId"
                            value={formData.taxId}
                            onChange={handleChange}
                            className={styles.input} 
                            placeholder="XXX-XX-XXXX" 
                        />
                    </div>
                </div>

                 <div className={styles.row}>
                    <div className={styles.field}>
                        <label className={styles.label}>Document Type</label>
                        <select 
                            name="documentType"
                            value={formData.documentType}
                            onChange={handleChange}
                            className={styles.select}
                        >
                            <option value="id_card">ID Card</option>
                            <option value="passport">Passport</option>
                            <option value="drivers_license">Driver's License</option>
                        </select>
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Doc Number</label>
                        <input 
                            name="documentNumber"
                            value={formData.documentNumber}
                            onChange={handleChange}
                            className={styles.input} 
                            placeholder="A12345678" 
                        />
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button type="submit">Create Account</Button>
                </div>
            </form>
        </Modal>
    );
};

export default RegisterModal;
