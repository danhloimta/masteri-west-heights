import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, FileText, ExternalLink, ShieldCheck, PhoneCall, Building2, X, Loader2 } from 'lucide-react';
import api from '../../../api/client';
import { AnimatePresence, motion } from 'framer-motion';

const iconMap = { FileText, ShieldCheck, PhoneCall, Building2 };

const HandbookList = () => {
    const [handbooks, setHandbooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        content: '',
        icon: 'FileText',
        external_link: '',
        order: 0,
        is_active: true
    });

    useEffect(() => {
        fetchHandbooks();
    }, []);

    const fetchHandbooks = async () => {
        try {
            const response = await api.get('/v1/handbooks');
            setHandbooks(response.data);
        } catch (error) {
            console.error('Failed to fetch handbooks');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                title: item.title,
                description: item.description || '',
                content: item.content || '',
                icon: item.icon,
                external_link: item.external_link || '',
                order: item.order,
                is_active: item.is_active
            });
        } else {
            setEditingItem(null);
            setFormData({
                title: '',
                description: '',
                content: '',
                icon: 'FileText',
                external_link: '',
                order: handbooks.length,
                is_active: true
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (editingItem) {
                const res = await api.put(`/v1/handbooks/${editingItem.id}`, formData);
                setHandbooks(handbooks.map(h => h.id === editingItem.id ? res.data : h));
            } else {
                const res = await api.post('/v1/handbooks', formData);
                setHandbooks([...handbooks, res.data]);
            }
            setIsModalOpen(false);
        } catch (error) {
            alert('Có lỗi xảy ra');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa mục sổ tay này?')) return;
        try {
            await api.delete(`/v1/handbooks/${id}`);
            setHandbooks(handbooks.filter(h => h.id !== id));
        } catch (error) {
            alert('Xóa thất bại');
        }
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Sổ tay Cư dân</h1>
                    <p className="text-slate-500">Quản lý các tài liệu hướng dẫn và quy định cho cư dân</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Thêm mục mới
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {loading ? (
                    [1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-white rounded-[2rem] animate-pulse"></div>)
                ) : handbooks.map((item) => {
                    const Icon = iconMap[item.icon] || FileText;
                    return (
                        <div key={item.id} className="bg-white p-6 rounded-[2rem] shadow-brand-md border border-slate-100 flex items-center gap-6 group hover:border-primary/20 transition-all">
                            <div className="h-20 w-20 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all flex-shrink-0">
                                <Icon size={40} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-slate-800 text-xl truncate">{item.title}</h3>
                                <p className="text-sm text-slate-500 line-clamp-2 mt-1">{item.description}</p>
                            </div>
                            <div className="flex flex-col gap-2 border-l border-slate-50 pl-6">
                                <button
                                    onClick={() => handleOpenModal(item)}
                                    className="p-2 text-slate-400 hover:text-primary hover:bg-white rounded-xl transition-all shadow-sm"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="p-2 text-slate-400 hover:text-cta hover:bg-white rounded-xl transition-all shadow-sm"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    );
                })}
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
                                <h2 className="text-2xl font-bold">{editingItem ? 'Sửa sổ tay' : 'Thêm mục sổ tay mới'}</h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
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

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Mô tả ngắn</label>
                                    <textarea
                                        rows={2}
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Icon</label>
                                        <select
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={formData.icon}
                                            onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        >
                                            <option value="FileText">Văn bản</option>
                                            <option value="ShieldCheck">An ninh</option>
                                            <option value="PhoneCall">Liên lạc</option>
                                            <option value="Building2">Tòa nhà</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Thứ tự hiển thị</label>
                                        <input
                                            type="number"
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={formData.order}
                                            onChange={e => setFormData({ ...formData, order: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Đường dẫn ngoài (Tùy chọn)</label>
                                    <input
                                        type="text"
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                        value={formData.external_link}
                                        onChange={e => setFormData({ ...formData, external_link: e.target.value })}
                                        placeholder="Link PDF hoặc website bên ngoài"
                                    />
                                </div>

                                <button
                                    disabled={submitting}
                                    className="w-full bg-primary text-white py-5 rounded-2xl text-lg font-bold shadow-brand-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                                >
                                    {submitting && <Loader2 className="animate-spin" size={20} />}
                                    {editingItem ? 'Cập nhật' : 'Thêm vào sổ tay'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default HandbookList;
