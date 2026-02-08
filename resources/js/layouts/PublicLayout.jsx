import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Phone, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PublicLayout = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();
    const isHome = location.pathname === '/';

    const NavLink = ({ to, children, anchor }) => {
        if (isHome && anchor) {
            return (
                <a href={anchor} className="hover:text-primary transition-colors cursor-pointer">
                    {children}
                </a>
            );
        }
        return (
            <Link to={to} className="hover:text-primary transition-colors cursor-pointer">
                {children}
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-bg-brand/30">
            {/* Navigation */}
            <nav className="fixed top-4 left-4 right-4 z-50 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-brand-md px-6 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <Building2 className="text-primary h-8 w-8" />
                    <span className="text-2xl font-heading font-bold text-text-brand">Skyline Residences</span>
                </Link>
                <div className="hidden md:flex items-center gap-8 font-semibold text-sm">
                    <NavLink to="/#handbook" anchor="#handbook">Dịch vụ</NavLink>
                    <NavLink to="/#community" anchor="#community">Cộng đồng</NavLink>
                    <NavLink to="/news">Tin tức</NavLink>
                    <NavLink to="/events">Sự kiện</NavLink>
                    <NavLink to="/#contact" anchor="#contact">Liên hệ</NavLink>
                </div>
                <div className="flex items-center gap-4">
                    {user ? (
                        <Link to="/admin" className="btn-secondary py-2 px-4 shadow-none border-slate-200">
                            Dashboard
                        </Link>
                    ) : (
                        <Link to="/login" className="btn-primary py-2 px-6">
                            Đăng nhập
                        </Link>
                    )}
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-24 min-h-[calc(100-200px)]">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-16 mt-24">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12 text-left">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-white">
                            <Building2 className="text-primary h-8 w-8" />
                            <span className="text-2xl font-heading font-bold">Skyline</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Kiến trúc đẳng cấp, cộng đồng văn minh. <br />
                            Nơi mỗi khoảnh khắc đều trở nên đáng giá.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Liên kết nhanh</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link></li>
                            <li><Link to="/news" className="hover:text-primary transition-colors">Tin tức cư dân</Link></li>
                            <li><Link to="/events" className="hover:text-primary transition-colors">Sự kiện cộng đồng</Link></li>
                            <li><Link to="/gallery" className="hover:text-primary transition-colors">Thư viện ảnh</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Liên hệ BQL</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-2"><Phone size={14} /> 1900 123 456</li>
                            <li className="flex items-center gap-2"><Info size={14} /> Tầng trệt, Tòa A, Skyline</li>
                            <li className="flex items-center gap-2 italic text-xs">Email: bql@skyline-residences.vn</li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 pt-12 mt-12 border-t border-white/5 text-center text-xs">
                    <p>© 2026 Skyline Residences. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
