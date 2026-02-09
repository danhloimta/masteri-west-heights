import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Newspaper,
    Calendar,
    Image as ImageIcon,
    Settings,
    LogOut,
    Menu,
    X,
    Bell,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const { user, logout } = useAuth();
    const { settings } = useSettings();

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Tin tức', href: '/admin/news', icon: Newspaper },
        { name: 'Sự kiện', href: '/admin/events', icon: Calendar },
        { name: 'Thư viện', href: '/admin/gallery', icon: ImageIcon },
        { name: 'Thông báo', href: '/admin/announcements', icon: Bell },
        { name: 'Tiện ích', href: '/admin/facilities', icon: ImageIcon },
        { name: 'Sổ tay', href: '/admin/handbooks', icon: ImageIcon },
        { name: 'Phản hồi', href: '/admin/feedback', icon: Bell },
        { name: 'Cài đặt', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col fixed inset-y-0 z-50`}>
                <div className="p-6 flex items-center justify-between">
                    {sidebarOpen && (
                        <a href="/" className="text-xl font-bold text-primary truncate pr-2">
                            {settings?.site_name?.split(' ')[0] || 'Masteri West Heights'} Admin
                        </a>
                    )}
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-slate-800 rounded flex-shrink-0">
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
                    {navigation.map((item) => {
                        const active = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                title={!sidebarOpen ? item.name : ''}
                                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${active ? 'bg-primary text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }`}
                            >
                                <item.icon size={20} />
                                {sidebarOpen && <span className="truncate">{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 p-3 w-full text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-colors"
                    >
                        <LogOut size={20} />
                        {sidebarOpen && <span>Đăng xuất</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
                {/* Header */}
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-40">
                    <h2 className="text-xl font-semibold capitalize truncate pr-4 hover:text-primary cursor-pointer" onClick={() => navigate('/admin')}>
                        {navigation.find(n => n.href === location.pathname)?.name || 'Admin'}
                    </h2>

                    <div className="flex items-center gap-4 flex-shrink-0">
                        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cta rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold">{user?.name || 'Admin'}</p>
                                <p className="text-xs text-slate-500 font-medium">BQL {settings?.site_name || 'Masteri West Heights'}</p>
                            </div>
                            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
