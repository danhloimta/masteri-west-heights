import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Megaphone, Clock, X, Loader2 } from 'lucide-react';
import api from '../../../api/client';
import { AnimatePresence, motion } from 'framer-motion';

const AnnouncementList = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        type: 'Kỹ thuật',
        is_active: true,
        published_at: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        try {
            const response = await api.get('/v1/announcements');
            setAnnouncements(response.data);
        } catch (error) {
            console.error('Failed to fetch announcements');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                title: item.title,
                content: item.content || '',
                type: item.type,
                is_active: item.is_active,
                published_at: item.published_at ? new Date(item.published_at).toISOString().split('T')[0] : ''
            });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                content: '',
                type: 'Kỹ thuật',
                is_active: true,
                published_at: new Date().toISOString().split('T')[0]
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (editingItem) {
                const res = await api.put(`/v1/announcements/${editingItem.id}`, formData);
                setAnnouncements(announcements.map(a => a.id === editingItem.id ? res.data : a));
            } else {
                const res = await api.post('/v1/announcements', formData);
                setAnnouncements([res.data, ...announcements]);
            }
            setIsModalOpen(false);
        } catch (error) {
            alert('Có lỗi xảy ra');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa thông báo này?')) return;
        try {
            await api.delete(`/v1/announcements/${id}`);
            setAnnouncements(announcements.filter(a => a.id !== id));
        } catch (error) {
            alert('Xóa thất bại');
        }
    };

    const handleToggleActive = async (item) => {
        try {
            await api.put(`/v1/announcements/${item.id}`, { is_active: !item.is_active });
            setAnnouncements(announcements.map(a => a.id === item.id ? { ...a, is_active: !a.is_active } : a));
        } catch (error) {
            alert('Cập nhật thất bại');
        }
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Quản lý Thông báo</h1>
                    <p className="text-slate-500">Các thông báo khẩn cấp và bảng tin cho cư dân</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Thêm thông báo
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-brand-md border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 font-bold text-slate-700">Tiêu đề</th>
                            <th className="px-6 py-4 font-bold text-slate-700">Loại</th>
                            <th className="px-6 py-4 font-bold text-slate-700">Trạng thái</th>
                            <th className="px-6 py-4 font-bold text-slate-700">Ngày đăng</th>
                            <th className="px-6 py-4 font-bold text-slate-700 text-right">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan="5" className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-full"></div></td>
                                </tr>
                            ))
                        ) : announcements.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-slate-400 italic">Chưa có thông báo nào.</td>
                            </tr>
                        ) : announcements.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                                            <Megaphone size={16} />
                                        </div>
                                        <span className="font-semibold text-slate-800">{item.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.type === 'Khẩn cấp' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                        {item.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleToggleActive(item)}
                                        className="flex items-center"
                                    >
                                        <span className={`h-2.5 w-2.5 rounded-full inline-block mr-2 ${item.is_active ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                                        <span className="text-sm text-slate-600">{item.is_active ? 'Hiển thị' : 'Ẩn'}</span>
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {item.published_at ? new Date(item.published_at).toLocaleDateString('vi-VN') : '---'}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => handleOpenModal(item)}
                                            className="p-2 text-slate-400 hover:text-primary hover:bg-white rounded-lg transition-all shadow-sm"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="p-2 text-slate-400 hover:text-cta hover:bg-white rounded-lg transition-all shadow-sm"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-[2.5rem] shadow-brand-2xl w-full max-w-2xl relative z-10 overflow-hidden"
                        >
                            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="text-2xl font-bold">{editingItem ? 'Sửa thông báo' : 'Thêm thông báo mới'}</h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Tiêu đề</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Loại thông báo</label>
                                        <select
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={formData.type}
                                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        >
                                            <option value="Khẩn cấp">Khẩn cấp</option>
                                            <option value="Kỹ thuật">Kỹ thuật</option>
                                            <option value="Vệ sinh">Vệ sinh</option>
                                            <option value="Sự kiện">Sự kiện nội khu</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Ngày đăng</label>
                                        <input
                                            type="date"
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={formData.published_at}
                                            onChange={e => setFormData({ ...formData, published_at: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Nội dung chi tiết</label>
                                    <textarea
                                        rows={4}
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                        value={formData.content}
                                        onChange={e => setFormData({ ...formData, content: e.target.value })}
                                    />
                                </div>

                                <button
                                    disabled={submitting}
                                    className="w-full bg-primary text-white py-5 rounded-2xl text-lg font-bold shadow-brand-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                                >
                                    {submitting && <Loader2 className="animate-spin" size={20} />}
                                    {editingItem ? 'Cập nhật' : 'Đăng thông báo'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AnnouncementList;
