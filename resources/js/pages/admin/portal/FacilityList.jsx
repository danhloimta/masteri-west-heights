import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Building2, Waves, Dumbbell, Car, ToggleLeft, ToggleRight, X, Loader2 } from 'lucide-react';
import api from '../../../api/client';
import { AnimatePresence, motion } from 'framer-motion';

const iconMap = { Waves, Dumbbell, Car, Building2 };

const FacilityList = () => {
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        status: 'Hoạt động',
        icon: 'Building2',
        color_class: 'text-emerald-500',
        order: 0,
        is_active: true
    });

    useEffect(() => {
        fetchFacilities();
    }, []);

    const fetchFacilities = async () => {
        try {
            const response = await api.get('/v1/facilities');
            setFacilities(response.data);
        } catch (error) {
            console.error('Failed to fetch facilities');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                name: item.name,
                status: item.status,
                icon: item.icon,
                color_class: item.color_class,
                order: item.order,
                is_active: item.is_active
            });
        } else {
            setEditingItem(null);
            setFormData({
                name: '',
                status: 'Hoạt động',
                icon: 'Building2',
                color_class: 'text-emerald-500',
                order: facilities.length,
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
                const res = await api.put(`/v1/facilities/${editingItem.id}`, formData);
                setFacilities(facilities.map(f => f.id === editingItem.id ? res.data : f));
            } else {
                const res = await api.post('/v1/facilities', formData);
                setFacilities([...facilities, res.data]);
            }
            setIsModalOpen(false);
        } catch (error) {
            alert('Có lỗi xảy ra, vui lòng thử lại.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa tiện ích này?')) return;
        try {
            await api.delete(`/v1/facilities/${id}`);
            setFacilities(facilities.filter(f => f.id !== id));
        } catch (error) {
            alert('Xóa thất bại');
        }
    };

    const handleToggleActive = async (item) => {
        try {
            await api.put(`/v1/facilities/${item.id}`, { is_active: !item.is_active });
            setFacilities(facilities.map(f => f.id === item.id ? { ...f, is_active: !f.is_active } : f));
        } catch (error) {
            alert('Cập nhật thất bại');
        }
    };

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Quản lý Tiện ích</h1>
                    <p className="text-slate-500">Cập nhật trạng thái hoạt động của các phân khu tiện ích</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Thêm tiện ích
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading ? (
                    [1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-white rounded-3xl animate-pulse"></div>)
                ) : facilities.map((item) => {
                    const Icon = iconMap[item.icon] || Building2;
                    return (
                        <div key={item.id} className="bg-white p-6 rounded-[2rem] shadow-brand-md border border-slate-100 flex flex-col items-center text-center relative overflow-hidden group">
                            <div className="h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                <Icon size={32} />
                            </div>
                            <h3 className="font-bold text-slate-800 text-lg">{item.name}</h3>
                            <div className={`mt-2 text-sm font-black uppercase tracking-tighter ${item.color_class}`}>
                                {item.status}
                            </div>

                            <div className="mt-8 pt-4 border-t border-slate-50 w-full flex items-center justify-between">
                                <button
                                    onClick={() => handleToggleActive(item)}
                                    className={`flex items-center gap-2 text-xs font-bold ${item.is_active ? 'text-emerald-600' : 'text-slate-400'}`}
                                >
                                    {item.is_active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                                    {item.is_active ? 'Đang bật' : 'Đang ẩn'}
                                </button>
                                <div className="flex gap-1">
                                    <button
                                        onClick={() => handleOpenModal(item)}
                                        className="p-2 text-slate-300 hover:text-primary transition-colors"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 text-slate-300 hover:text-cta transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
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
                            className="bg-white rounded-[2.5rem] shadow-brand-2xl w-full max-w-lg relative z-10 overflow-hidden"
                        >
                            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="text-2xl font-bold">{editingItem ? 'Sửa tiện ích' : 'Thêm tiện ích mới'}</h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Tên tiện ích</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="VD: Bể bơi"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Trạng thái & Màu sắc</label>
                                        <select
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={`${formData.status}|${formData.color_class}`}
                                            onChange={e => {
                                                const [status, color] = e.target.value.split('|');
                                                setFormData({ ...formData, status, color_class: color });
                                            }}
                                        >
                                            <option value="Hoạt động|text-emerald-500">Xanh lá (Hoạt động)</option>
                                            <option value="Mở cửa|text-emerald-500">Mở cửa (Xanh lá)</option>
                                            <option value="Bảo trì|text-amber-500">Vàng (Bảo trì)</option>
                                            <option value="Đóng cửa|text-red-500">Đỏ (Đóng cửa)</option>
                                            <option value="Hết chỗ|text-red-500">Hết chỗ (Đỏ)</option>
                                            <option value="Tạm dừng|text-slate-400">Xám (Tạm dừng)</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Icon (Lucide)</label>
                                        <select
                                            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            value={formData.icon}
                                            onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                        >
                                            <option value="Building2">Mặc định</option>
                                            <option value="Waves">Sóng (Bể bơi)</option>
                                            <option value="Dumbbell">Tạ (Gym)</option>
                                            <option value="Car">Ô tô (Bãi xe)</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    disabled={submitting}
                                    className="w-full bg-primary text-white py-5 rounded-2xl text-lg font-bold shadow-brand-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                                >
                                    {submitting && <Loader2 className="animate-spin" size={20} />}
                                    {editingItem ? 'Cập nhật' : 'Thêm mới'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FacilityList;
