import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Calendar,
    MapPin,
    Edit,
    Trash2,
    Clock,
    CheckCircle,
    PlayCircle,
    Eye
} from 'lucide-react';
import api from '../../../api/client';
import { Skeleton } from '../../../components/ui/Skeleton';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await api.get('/v1/events');
            setEvents(response.data.data);
        } catch (error) {
            console.error('Failed to fetch events');
        } finally {
            setLoading(false);
        }
    };

    const deleteEvent = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa sự kiện này?')) return;
        try {
            await api.delete(`/v1/events/${id}`);
            setEvents(events.filter(e => e.id !== id));
        } catch (error) {
            alert('Xóa thất bại.');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'upcoming':
                return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><Clock size={12} /> Sắp diễn ra</span>;
            case 'ongoing':
                return <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><PlayCircle size={12} /> Đang diễn ra</span>;
            case 'completed':
                return <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><CheckCircle size={12} /> Đã kết thúc</span>;
            default:
                return <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit">{status}</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Tìm kiếm sự kiện..." className="input pl-10 w-full" />
                </div>
                <Link to="/admin/events/create" className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Thêm sự kiện
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-brand-md border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Sự kiện</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Thời gian</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Địa điểm</th>
                            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Trạng thái</th>
                            <th className="px-6 py-4 text-sm font-bold uppercase tracking-wider text-slate-500 text-right">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            [1, 2, 3, 4, 5].map(i => (
                                <tr key={i}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <Skeleton className="h-12 w-12 rounded-xl" />
                                            <div className="space-y-2 flex-1">
                                                <Skeleton className="h-4 w-1/2" />
                                                <Skeleton className="h-3 w-1/3" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                    <td className="px-6 py-4"><Skeleton className="h-6 w-24 rounded-full" /></td>
                                    <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-8 rounded-lg ml-auto" /></td>
                                </tr>
                            ))
                        ) : events.length === 0 ? (
                            <tr><td colSpan="5" className="px-6 py-10 text-center text-slate-500">Chưa có sự kiện nào.</td></tr>
                        ) : (
                            events.map((event) => (
                                <tr key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 bg-primary/5 text-primary rounded-xl flex flex-col items-center justify-center font-bold">
                                                <span className="text-xs uppercase leading-none opacity-60">{new Date(event.start_date).toLocaleString('vi-VN', { month: 'short' })}</span>
                                                <span className="text-xl leading-none">{new Date(event.start_date).getDate()}</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{event.title}</p>
                                                <p className="text-xs text-slate-500 truncate max-w-xs">{event.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm">
                                            <p className="font-medium text-slate-700">{new Date(event.start_date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
                                            <p className="text-slate-400 text-xs">{new Date(event.start_date).toLocaleDateString('vi-VN')}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1 text-sm text-slate-500">
                                            <MapPin size={14} /> {event.location || 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(event.status)}
                                    </td>
                                    <td className="px-6 py-4 text-right flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity mt-3">
                                        <Link to={`/events/${event.slug}`} target="_blank" className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-emerald-500 transition-all">
                                            <Eye size={18} />
                                        </Link>
                                        <Link to={`/admin/events/${event.id}/edit`} className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-primary transition-all">
                                            <Edit size={18} />
                                        </Link>
                                        <button
                                            onClick={() => deleteEvent(event.id)}
                                            className="p-2 hover:bg-white hover:shadow-brand-sm rounded-lg text-slate-400 hover:text-red-500 transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EventList;
