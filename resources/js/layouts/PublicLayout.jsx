import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Phone, Info, Menu, X, Sun, Moon, Mail } from 'lucide-react';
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
        let isActive = false;

        // For anchor links (Tiện ích, Liên hệ)
        if (anchor) {
            // Only active if we're on home page AND hash matches
            isActive = isHome && location.hash === anchor;
        } else {
            // For regular routes
            if (to === '/') {
                // Home is active only when pathname is exactly '/' AND no hash (to avoid conflict with anchor links)
                isActive = location.pathname === '/' && !location.hash;
            } else {
                // Other routes: exact match or starts with (for sub-routes like /news/slug)
                isActive = location.pathname === to ||
                    (location.pathname.startsWith(to) && to !== '/');
            }
        }

        const activeClass = isActive
            ? "text-primary font-bold border-primary"
            : "";

        const baseClass = `hover:text-primary transition-colors cursor-pointer border-b-2 border-transparent pb-1 ${activeClass}`;

        if (isHome && anchor) {
            return (
                <a href={anchor} className={`${baseClass} dark:text-slate-300 dark:hover:text-primary`} onClick={onClick}>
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
        <div className="min-h-screen bg-bg-brand overflow-x-hidden">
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
                        <NavLink to="/" anchor={null}>Trang chủ</NavLink>
                        <NavLink to="/news" anchor={null}>Thông báo</NavLink>
                        <NavLink to="/events" anchor={null}>Sự kiện</NavLink>
                        <NavLink to="/gallery" anchor={null}>Thư viện</NavLink>
                        <NavLink to="/" anchor="#handbook">Tiện ích</NavLink>
                        <NavLink to="/" anchor="#contact">Liên hệ</NavLink>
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
                                <NavLink to="/" anchor={null} onClick={() => setIsMenuOpen(false)}>Trang chủ</NavLink>
                                <NavLink to="/news" anchor={null} onClick={() => setIsMenuOpen(false)}>Thông báo</NavLink>
                                <NavLink to="/events" anchor={null} onClick={() => setIsMenuOpen(false)}>Sự kiện</NavLink>
                                <NavLink to="/gallery" anchor={null} onClick={() => setIsMenuOpen(false)}>Thư viện</NavLink>
                                <NavLink to="/" anchor="#handbook" onClick={() => setIsMenuOpen(false)}>Tiện ích</NavLink>
                                <NavLink to="/" anchor="#contact" onClick={() => setIsMenuOpen(false)}>Liên hệ</NavLink>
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
            <footer className="bg-slate-900 text-slate-400">
                <div className="max-w-7xl mx-auto px-4 pt-12 pb-10 border-t border-white/5">
                    <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] items-start">
                        {/* Brand + tagline */}
                        <div className="space-y-5">
                            <div className="inline-flex items-center gap-3 px-3 ">
                                <img
                                    src="/images/logo.png"
                                    alt={settings?.site_name || 'Masteri West Heights'}
                                    className="h-10 w-10 md:h-30 md:w-30 object-contain"
                                />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
                                        Resident Portal
                                    </p>
                                    <p className="text-lg md:text-2xl font-heading font-bold text-white">
                                        {settings?.site_name || 'Masteri West Heights Residences'}
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm md:text-base leading-relaxed text-slate-300">
                                Kiến trúc đẳng cấp, cộng đồng văn minh, dịch vụ tận tâm. <br className="hidden md:block" />
                                Nơi mỗi khoảnh khắc tại{' '}
                                <span className="text-primary font-semibold">
                                    {settings?.site_name || 'Masteri West Heights'}
                                </span>{' '}
                                đều trở nên đáng giá.
                            </p>
                        </div>

                        {/* Quick links */}
                        <div>
                            <h4 className="text-white font-semibold mb-4 text-sm tracking-[0.2em] uppercase">
                                Liên kết nhanh
                            </h4>
                            <ul className="space-y-2.5 text-sm">
                                <li><NavLink to="/">Trang chủ</NavLink></li>
                                <li><NavLink to="/news">Tin tức cư dân</NavLink></li>
                                <li><NavLink to="/events">Sự kiện cộng đồng</NavLink></li>
                                <li><NavLink to="/gallery">Thư viện ảnh</NavLink></li>
                            </ul>
                        </div>

                        {/* BQL contact */}
                        <div>
                            <h4 className="text-white font-semibold mb-4 text-sm tracking-[0.2em] uppercase">
                                Liên hệ BQL
                            </h4>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <Phone size={14} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span>
                                        <span className="block font-semibold text-slate-200">Hotline kỹ thuật / lễ tân</span>
                                        <span>037 991 0808 - 037 991 1818</span>
                                        <span className="block text-[11px] text-slate-500">
                                            Kỹ thuật, bảo hành bảo trì, lễ tân, đăng ký xe
                                        </span>
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="flex-shrink-0 mt-0.5">
                                        <Info size={14} className="text-primary" />
                                    </span>
                                    <span>
                                        <span className="block font-semibold text-slate-200">Tổng đài CSKH</span>
                                        <span>083 479 8159</span>
                                    </span>
                                </li>
                                <li className="flex items-start gap-2 italic text-xs">
                                    <Mail size={14} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span className="space-y-0.5 not-italic">
                                        <span className="block text-[11px] text-slate-400">
                                            BQL: MasteriWestHeights-MO@Masteriseproperty.com
                                        </span>
                                    </span>
                                </li>
                                <li className="flex items-start gap-2 italic text-xs">
                                    <Mail size={14} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span className="space-y-0.5 not-italic">
                                        <span className="block">
                                            BQT: {settings?.email || 'bql@masteriwestheights-residences.vn'}
                                        </span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] md:text-xs text-slate-500">
                        <p>
                            © {new Date().getFullYear()}{' '}
                            {settings?.site_name || 'Masteri West Heights Residences'}. All rights reserved.
                        </p>
                        {/* <p className="text-slate-600">
                            Vận hành bởi <span className="font-semibold text-slate-300">Ban Quản Lý Cụm Nhà</span>
                        </p> */}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
