import { Link } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AuthContext from '../context/AuthContext';
import ModalContext from '../context/ModalContext';
import { Menu, LogOut, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';

const Navbar = ({ onMenuClick, isCollapsed, isSidebarOpen }) => {
    const { user, logout } = useContext(AuthContext);
    const { openModal } = useContext(ModalContext);
    const { t } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const textColor = isScrolled ? 'text-white' : 'text-primary';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`z-50 flex justify-between items-center ${textColor} ${isScrolled
                ? `fixed top-4 left-1/2 -translate-x-1/2 w-[90%] transition-none ${user ? (isCollapsed ? 'lg:left-[calc(50%+2.5rem)] lg:w-[calc(100%-9rem)]' : 'lg:left-[calc(50%+8rem)] lg:w-[calc(100%-20rem)]') : ''} max-w-5xl rounded-full glass-panel shadow-2xl px-6 md:px-12 py-3 bg-primary/90 backdrop-blur-xl border border-white/20 animate-slide-down`
                : 'absolute top-0 w-full bg-transparent px-6 md:px-12 py-4'
                }`}
        >
            <div className="flex items-center gap-4">
                {/* Logo - Left Aligned */}
                <Link
                    to="/"
                    className={`text-2xl font-extrabold tracking-wide ${textColor} hover:text-accent-yellow transition-colors lg:translate-x-0`}
                >
                    {t('project_name')}
                </Link>
            </div>

            <div className="flex items-center gap-4">
                {/* Desktop Navigation Links - Hidden on Mobile */}
                <div className="hidden lg:flex items-center gap-4">
                    {user && <Link to="/dashboard" className={`${textColor} hover:text-accent-yellow transition font-medium`}>{t('dashboard')}</Link>}
                    <Link to="/courses" className={`${textColor} hover:text-accent-yellow transition font-medium`}>{t('all_courses')}</Link>
                </div>

                {user ? (
                    <div className="flex items-center gap-4">
                        {/* Removed 'Welcome' message to simplify translation and space */}
                        <div className="hidden lg:flex items-center gap-2">
                            <span className={`${textColor} font-medium`}>{user.username}</span>
                        </div>
                        <button onClick={logout} className="bg-accent-yellow hover:bg-accent-navy hover:text-accent-yellow text-accent-navy px-4 py-2 rounded-md transition duration-300 font-bold text-sm shadow-sm hidden md:block">{t('logout')}</button>
                        {/* Mobile Logout Icon */}
                        <button onClick={logout} className={`md:hidden ${textColor} hover:text-accent-yellow`}>
                            <LogOut size={24} />
                        </button>
                        {onMenuClick && (
                            <button onClick={onMenuClick} className={`lg:hidden ${textColor} hover:text-accent-yellow transition-colors p-1 relative z-10 ml-2`}>
                                {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        )}

                    </div>
                ) : (
                    <>
                        <button onClick={() => openModal('login')} className={`${textColor} hover:text-accent-yellow transition font-bold`}>{t('login')}</button>
                        <button onClick={() => openModal('register')} className="bg-accent-yellow hover:bg-accent-yellow/90 text-accent-navy px-4 py-2 rounded-lg transition duration-300 font-bold text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Register</button>
                        {onMenuClick && (
                            <button onClick={onMenuClick} className={`lg:hidden ${textColor} hover:text-accent-yellow transition-colors p-1 relative z-10 ml-2`}>
                                {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        )}
                    </>
                )}

                {/* Language Toggle */}
                <LanguageToggle textColor={textColor} />
            </div>
        </nav >
    );
};

export default Navbar;
