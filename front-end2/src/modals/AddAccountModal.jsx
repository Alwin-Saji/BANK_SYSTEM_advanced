import React, { useState } from 'react';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';
import styles from './ModalForm.module.css';

const AddAccountModal = ({ isOpen, onClose }) => {
    const { addToast } = useToast();
    const [formData, setFormData] = useState({
        accountType: 'savings',
        currency: 'USD',
        initialDeposit: '',
        nickname: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.initialDeposit || parseFloat(formData.initialDeposit) < 100) {
            addToast("Minimum initial deposit is $100", "error");
            return;
        }

        // Simulate API call
        setTimeout(() => {
            addToast(`Successfully opened new ${formData.accountType} account!`, "success");
            onClose();
            setFormData({
                accountType: 'savings',
                currency: 'USD',
                initialDeposit: '',
                nickname: ''
            });
        }, 800);
    };

    if (!isOpen) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Open New Account">
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label className={styles.label}>Account Type</label>
                    <div className={styles.selectWrapper}>
                        <select 
                            name="accountType" 
                            value={formData.accountType}
                            onChange={handleChange}
                            className={styles.select}
                        >
                            <option value="savings">Savings Account</option>
                            <option value="checking">Checking Account</option>
                            <option value="investment">Investment Portfolio</option>
                            <option value="business">Business Account</option>
                        </select>
                    </div>
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Account Nickname (Optional)</label>
                    <input 
                        type="text" 
                        name="nickname"
                        value={formData.nickname}
                        onChange={handleChange}
                        placeholder="e.g. Vacation Fund"
                        className={styles.input}
                    />
                </div>

                <div className={styles.row}>
                    <div className={styles.field}>
                        <label className={styles.label}>Currency</label>
                        <select 
                            name="currency" 
                            value={formData.currency}
                            onChange={handleChange}
                            className={styles.select}
                            disabled
                        >
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                        </select>
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Initial Deposit</label>
                        <input 
                            type="number" 
                            name="initialDeposit"
                            value={formData.initialDeposit}
                            onChange={handleChange}
                            placeholder="Min. $100"
                            min="100"
                            className={styles.input}
                            required
                        />
                    </div>
                </div>

                <div className={styles.infoBox}>
                    <p>By clicking "Open Account", you agree to our Terms of Service and Electronic Disclosure Agreement.</p>
                </div>

                <div className={styles.actions}>
                    <Button type="button" variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                        Open Account
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default AddAccountModal;
