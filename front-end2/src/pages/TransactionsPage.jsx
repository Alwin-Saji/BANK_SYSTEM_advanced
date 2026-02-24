import React from 'react';
import TransactionForm from '../components/transactions/TransactionForm';
import Statement from '../components/transactions/Statement';
import styles from './TransactionsPage.module.css';

const TransactionsPage = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Transactions</h1>
            <div className={styles.grid}>
                <div className={styles.formSection}>
                    <TransactionForm />
                </div>
                <div className={styles.statementSection}>
                    <Statement />
                </div>
            </div>
        </div>
    );
};

export default TransactionsPage;
