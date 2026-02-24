import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, User, Briefcase } from 'lucide-react';
import Button from '../common/Button';
import styles from './Navbar.module.css';

const Navbar = ({ onOpenLogin }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [accountType, setAccountType] = useState('personal'); // 'personal' or 'business'

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.brandSection}>
                    <Link to="/" className={styles.logo}>
                         {/* Simple geometric logo */}
                         <div className={styles.logoIcon}></div>
                        <span className={styles.logoText}>NEXUS</span>
                    </Link>
                    
                    <div className={styles.typeToggle}>
                        <button 
                            className={`${styles.toggleBtn} ${accountType === 'personal' ? styles.active : ''}`}
                            onClick={() => setAccountType('personal')}
                        >
                            Personal
                        </button>
                        <span className={styles.divider}>|</span>
                        <button 
                            className={`${styles.toggleBtn} ${accountType === 'business' ? styles.active : ''}`}
                            onClick={() => setAccountType('business')}
                        >
                            Business
                        </button>
                    </div>
                </div>

                <div className={`${styles.navLinks} ${isMenuOpen ? styles.showMenu : ''}`}>
                    <NavLink to="/dashboard" className={({isActive}) => isActive ? styles.activeLink : styles.link}>Dashboard</NavLink>
                    <NavLink to="/transactions" className={({isActive}) => isActive ? styles.activeLink : styles.link}>Transactions</NavLink>
                    <NavLink to="/profile" className={({isActive}) => isActive ? styles.activeLink : styles.link}>Profile</NavLink>
                    <NavLink to="/admin" className={({isActive}) => isActive ? styles.activeLink : styles.link}>Admin</NavLink>
                    
                    {/* Mobile Only Actions in Menu */}
                    <div className={styles.mobileActions}>
                         <Button variant="secondary" onClick={onOpenLogin} className={styles.loginBtnMobile}>Login</Button>
                         <Button variant="primary" className={styles.openAccountBtnMobile}>Open Account</Button>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button variant="secondary" size="sm" className={styles.loginBtn} onClick={onOpenLogin}>
                        <div className={styles.btnContent}>
                             Login
                        </div>
                    </Button>
                    <Button variant="primary" size="sm" className={styles.openAccountBtn}>
                        Open Account
                    </Button>
                    
                    <button className={styles.mobileToggle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
