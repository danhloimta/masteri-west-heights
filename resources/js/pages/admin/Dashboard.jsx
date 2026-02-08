import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Newspaper, Calendar, Image as ImageIcon, Users, ArrowUpRight, TrendingUp, Loader2 } from 'lucide-react';
import api from '../../api/client';

const Dashboard = () => {
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await api.get('/v1/dashboard');
            setData(response.data);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'news': return <Newspaper size={20} />;
            case 'event': return <Calendar size={20} />;
            default: return <Newspaper size={20} />;
        }
    };

    const getStatColor = (index) => {
        const colors = [
            'bg-blue-500',
            'bg-purple-500',
            'bg-orange-500',
            'bg-emerald-500'
        ];
        return colors[index % colors.length];
    };

    const getStatIcon = (index) => {
        const icons = [Newspaper, Calendar, ImageIcon, Users];
        return icons[index % icons.length];
    };

    if (loading) return (
        <div className="min-h-[400px] flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(data?.stats || []).map((stat, index) => {
                    const Icon = getStatIcon(index);
                    return (
                        <div key={stat.name} className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100 hover:shadow-brand-lg transition-all border-b-4 border-b-transparent hover:border-b-primary">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${getStatColor(index)} p-3 rounded-2xl text-white`}>
                                    <Icon size={24} />
                                </div>
                                <span className="text-emerald-500 text-xs font-bold flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded">
                                    <TrendingUp size={12} /> {stat.trend}
                                </span>
                            </div>
                            <h3 className="text-slate-500 text-sm font-medium">{stat.name}</h3>
                            <p className="text-3xl font-bold text-text-brand mt-1">{stat.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Content Row */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-brand-md border border-slate-100 p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold">Hoạt động gần đây</h3>
                        <button
                            onClick={() => navigate('/admin/news')}
                            className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
                        >
                            Xem tất cả <ArrowUpRight size={16} />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {(data?.recent_activities || []).length > 0 ? (
                            data.recent_activities.map((activity) => (
                                <div key={`${activity.type}-${activity.id}`} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
                                    <div className="h-12 w-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary">
                                        {getIcon(activity.type)}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-slate-800 line-clamp-1">{activity.title}</h4>
                                        <p className="text-xs text-slate-500">Đăng bởi {activity.author} | {activity.time}</p>
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${activity.type === 'news' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                                        }`}>
                                        {activity.type === 'news' ? 'Tin tức' : 'Sự kiện'}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="py-10 text-center text-slate-400 italic">Chưa có hoạt động mới nào.</div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-brand-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold mb-6">Thao tác nhanh</h3>
                        <div className="space-y-4">
                            <button
                                onClick={() => navigate('/admin/news/create')}
                                className="w-full bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-4 transition-all"
                            >
                                <div className="bg-cta p-2 rounded-xl"><Newspaper size={18} /></div>
                                <span className="font-medium">Viết tin mới</span>
                            </button>
                            <button
                                onClick={() => navigate('/admin/events/create')}
                                className="w-full bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-4 transition-all"
                            >
                                <div className="bg-primary p-2 rounded-xl"><Calendar size={18} /></div>
                                <span className="font-medium">Tạo sự kiện</span>
                            </button>
                            <button
                                onClick={() => navigate('/admin/gallery/create')}
                                className="w-full bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex items-center gap-4 transition-all"
                            >
                                <div className="bg-secondary p-2 rounded-xl"><ImageIcon size={18} /></div>
                                <span className="font-medium">Tải hình ảnh</span>
                            </button>
                        </div>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 h-32 w-32 bg-primary/20 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
