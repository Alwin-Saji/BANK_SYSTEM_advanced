import React from 'react';
import { CreditCard, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Card from '../common/Card';
import styles from './AccountList.module.css';

const AccountList = () => {
    const { addToast } = useToast();

    const accounts = [
        { id: "1001", type: "Main Savings", balance: 12450.00, change: "+2.5%", status: "Active" },
        { id: "1002", type: "Checking Account", balance: 4200.50, change: "-0.4%", status: "Active" },
        { id: "1003", type: "Investment Portfolio", balance: 58900.00, change: "+12.8%", status: "Active" },
    ];

    const handleOptions = (id) => {
        addToast(`Opening options for account ending in ${id.slice(-4)}`, 'info');
    };

    return (
        <div className={styles.grid}>
            {accounts.map((acc, index) => (
                <Card key={acc.id} className={styles.accountCard}>
                    <div className={styles.cardHeader}>
                        <div className={styles.iconBox}>
                            <CreditCard size={20} />
                        </div>
                        <button 
                            className={styles.moreBtn}
                            onClick={() => handleOptions(acc.id)}
                            aria-label="Account options"
                        >
                            <MoreHorizontal size={18} />
                        </button>
                    </div>
                    
                    <div className={styles.cardBody}>
                        <span className={styles.balance}>${acc.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        <div className={styles.meta}>
                            <h3 className={styles.type}>{acc.type}</h3>
                            <span className={styles.accountNumber}>**** {acc.id.slice(-4)}</span>
                        </div>
                    </div>

                    <div className={styles.cardFooter}>
                        <div className={`${styles.badge} ${acc.change.startsWith('+') ? styles.positive : styles.negative}`}>
                            {acc.change.startsWith('+') ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                            {acc.change}
                        </div>
                        <span className={styles.status}>{acc.status}</span>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default AccountList;
