import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Phone, Info, Menu, X, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { motion, AnimatePresence } from 'framer-motion';

const PublicLayout = ({ children }) => {
    const { user } = useAuth();
    const { settings, theme, toggleTheme } = useSettings();
    const location = useLocation();
    const isHome = location.pathname === '/';
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const NavLink = ({ to, children, anchor, onClick }) => {
        const baseClass = "hover:text-primary transition-colors cursor-pointer";
        if (isHome && anchor) {
            return (
                <a href={anchor} className={baseClass} onClick={onClick}>
                    {children}
                </a>
            );
        }
        return (
            <Link to={to} className={`${baseClass} dark:text-slate-300 dark:hover:text-primary`} onClick={onClick}>
                {children}
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-bg-brand">
            {/* Navigation */}
            <nav className="fixed top-4 left-4 right-4 z-50">
                <div className="max-w-7xl mx-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl shadow-brand-md px-6 py-3 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <img
                            src="/images/logo.png"
                            alt={settings?.site_name || 'Masteri West Heights Residences'}
                            className="h-auto w-[100px] object-contain"
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6 font-semibold text-sm dark:text-slate-300">
                        <NavLink to="/">Trang chủ</NavLink>
                        <NavLink to="/news">Thông báo</NavLink>
                        <NavLink to="/events">Sự kiện</NavLink>
                        <NavLink to="/gallery">Thư viện</NavLink>
                        <NavLink to="/#handbook" anchor="#handbook">Tiện ích</NavLink>
                        <NavLink to="/#contact" anchor="#contact">Liên hệ</NavLink>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary transition-all shadow-sm"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>

                        <div className="hidden md:block">
                            {user ? (
                                <Link to="/admin" className="btn-secondary py-2 px-4 shadow-none border-slate-200 dark:border-slate-700 dark:text-slate-200">
                                    Dashboard
                                </Link>
                            ) : (
                                <Link to="/login" className="btn-primary py-2 px-6 text-sm">
                                    Đăng nhập
                                </Link>
                            )}
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden p-2 text-slate-600 dark:text-slate-400"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-24 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-100 dark:border-slate-800 rounded-[2rem] shadow-brand-2xl p-8 mx-4 md:hidden z-40"
                        >
                            <div className="flex flex-col gap-6 font-bold text-lg text-slate-800 dark:text-slate-100">
                                <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Trang chủ</NavLink>
                                <NavLink to="/news" onClick={() => setIsMenuOpen(false)}>Thông báo</NavLink>
                                <NavLink to="/events" onClick={() => setIsMenuOpen(false)}>Sự kiện</NavLink>
                                <NavLink to="/gallery" onClick={() => setIsMenuOpen(false)}>Thư viện</NavLink>
                                <NavLink to="/#handbook" anchor="#handbook" onClick={() => setIsMenuOpen(false)}>Tiện ích</NavLink>
                                <NavLink to="/#contact" anchor="#contact" onClick={() => setIsMenuOpen(false)}>Liên hệ</NavLink>
                                <hr className="border-slate-100 dark:border-slate-800" />
                                {user ? (
                                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-primary">Dashboard</Link>
                                ) : (
                                    <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-primary">Đăng nhập</Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Main Content */}
            <main className="pt-32 min-h-[calc(100vh-200px)]">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-16 mt-24">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 text-left">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-white">
                            <img
                                src="/images/logo.png"
                                alt={settings?.site_name || 'Masteri West Heights'}
                                className="h-8 w-8 object-contain"
                            />
                            <span className="text-2xl font-heading font-bold">{settings?.site_name?.split(' ')[0] || 'Masteri West Heights'}</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Kiến trúc đẳng cấp, cộng đồng văn minh. <br />
                            Nơi mỗi khoảnh khắc đều trở nên đáng giá.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Liên kết nhanh</h4>
                        <ul className="space-y-3 text-sm">
                            <li><NavLink to="/">Trang chủ</NavLink></li>
                            <li><NavLink to="/news">Tin tức cư dân</NavLink></li>
                            <li><NavLink to="/events">Sự kiện cộng đồng</NavLink></li>
                            <li><NavLink to="/gallery">Thư viện ảnh</NavLink></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Liên hệ BQL</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2"><Phone size={14} /> {settings?.hotline || '1900 123 456'}</li>
                            <li className="flex items-center gap-2 leading-relaxed">
                                <span className="flex-shrink-0"><Info size={14} /></span>
                                {settings?.address || 'Tầng trệt, Tòa A, Masteri West Heights'}
                            </li>
                            <li className="flex items-center gap-2 italic text-xs">Email: {settings?.email || 'bql@Masteri West Heights-residences.vn'}</li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 pt-12 mt-12 border-t border-white/5 text-center text-xs">
                    <p>© {new Date().getFullYear()} {settings?.site_name || 'Masteri West Heights Residences'}. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
