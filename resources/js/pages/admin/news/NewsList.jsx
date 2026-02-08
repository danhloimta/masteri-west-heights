import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    CheckCircle,
    Clock,
    XCircle
} from 'lucide-react';
import api from '../../../api/client';
import { Skeleton } from '../../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../../components/ui/ImageWithSkeleton';

const NewsList = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchNews();
    }, [search]);

    const fetchNews = async () => {
        try {
            const response = await api.get('/v1/news', {
                params: { search, status: 'all' } // The backend index supports search
            });
            setNews(response.data.data);
        } catch (error) {
            console.error('Failed to fetch news:', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteNews = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa tin tức này?')) return;
        try {
            await api.delete(`/v1/news/${id}`);
            setNews(news.filter(n => n.id !== id));
        } catch (error) {
            alert('Xóa thất bại.');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'published':
                return <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><CheckCircle size={12} /> Đã đăng</span>;
            case 'draft':
                return <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><Clock size={12} /> Bản nháp</span>;
            default:
                return <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><XCircle size={12} /> {status}</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm tin tức..."
                        className="input pl-10 w-full"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Link to="/admin/news/create" className="btn-primary flex items-center gap-2 w-fit">
                    <Plus size={20} /> Viết tin mới
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-brand-md border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Tin tức</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Danh mục</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Trạng thái</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Ngày đăng</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                [1, 2, 3, 4, 5].map(i => (
                                    <tr key={i}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
                                                <div className="space-y-2 flex-1">
                                                    <Skeleton className="h-4 w-1/2" />
                                                    <Skeleton className="h-3 w-1/3" />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                        <td className="px-6 py-4"><Skeleton className="h-8 w-8 rounded-lg ml-auto" /></td>
                                    </tr>
                                ))
                            ) : news.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">Không tìm thấy tin tức nào.</td>
                                </tr>
                            ) : (
                                news.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <ImageWithSkeleton
                                                    src={item.featured_image}
                                                    alt=""
                                                    containerClassName="h-10 w-10 bg-slate-100 rounded-lg flex-shrink-0"
                                                    className="h-full w-full object-cover"
                                                />
                                                <div className="max-w-xs sm:max-w-md">
                                                    <p className="font-bold text-slate-800 truncate">{item.title}</p>
                                                    <p className="text-xs text-slate-500 truncate">{item.excerpt}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-medium text-slate-600">{item.category?.name || 'Chưa phân loại'}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(item.status)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            {item.published_at ? new Date(item.published_at).toLocaleDateString('vi-VN') : '---'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link to={`/news/${item.slug}`} target="_blank" className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-primary transition-all">
                                                    <Eye size={18} />
                                                </Link>
                                                <Link to={`/admin/news/${item.id}/edit`} className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-secondary transition-all">
                                                    <Edit size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => deleteNews(item.id)}
                                                    className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-red-500 transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default NewsList;
