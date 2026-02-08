import React, { useEffect, useState } from 'react';
import { Trash2, CheckCircle, Eye, User, Home as HomeIcon, MessageSquare } from 'lucide-react';
import api from '../../../api/client';

const FeedbackList = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            const response = await api.get('/v1/feedback');
            setFeedbacks(response.data);
        } catch (error) {
            console.error('Failed to fetch feedback');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleRead = async (item) => {
        try {
            await api.put(`/v1/feedback/${item.id}`, { is_read: !item.is_read });
            setFeedbacks(feedbacks.map(f => f.id === item.id ? { ...f, is_read: !f.is_read } : f));
        } catch (error) {
            alert('Cập nhật thất bại');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa phản hồi này?')) return;
        try {
            await api.delete(`/v1/feedback/${id}`);
            setFeedbacks(feedbacks.filter(f => f.id !== id));
        } catch (error) {
            alert('Xóa thất bại');
        }
    };

    return (
        <>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Ý kiến Cư dân</h1>
                <p className="text-slate-500">Xem và quản lý các phản hồi, kiến nghị từ cư dân Masteri West Heights</p>
            </div>

            <div className="grid gap-6">
                {loading ? (
                    [1, 2, 3].map(i => <div key={i} className="h-32 bg-white rounded-3xl animate-pulse"></div>)
                ) : feedbacks.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl text-center text-slate-400 italic shadow-brand-md border border-slate-100">
                        Chưa có phản hồi nào từ cư dân.
                    </div>
                ) : feedbacks.map((item) => (
                    <div
                        key={item.id}
                        className={`bg-white p-6 rounded-[2rem] shadow-brand-md border transition-all ${item.is_read ? 'border-slate-100 opacity-80' : 'border-primary/20 bg-primary/5'
                            }`}
                    >
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                                        <User size={14} /> {item.name}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 border-l border-slate-200 pl-4">
                                        <HomeIcon size={14} /> Căn hộ {item.apartment_number}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 border-l border-slate-200 pl-4">
                                        {new Date(item.created_at).toLocaleString('vi-VN')}
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <MessageSquare size={20} className="text-primary flex-shrink-0 mt-1" />
                                    <p className="text-slate-700 leading-relaxed font-medium">{item.content}</p>
                                </div>
                            </div>
                            <div className="flex md:flex-col justify-end gap-2 shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                                <button
                                    onClick={() => handleToggleRead(item)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${item.is_read ? 'bg-slate-100 text-slate-500' : 'bg-primary text-white shadow-brand-sm'
                                        }`}
                                >
                                    <CheckCircle size={14} /> {item.is_read ? 'Đã đọc' : 'Đánh dấu đã đọc'}
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-400 hover:text-cta hover:bg-cta/5 transition-all"
                                >
                                    <Trash2 size={14} /> Xóa phản hồi
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default FeedbackList;
