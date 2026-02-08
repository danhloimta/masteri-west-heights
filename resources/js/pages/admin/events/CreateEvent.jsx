import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Save,
    ArrowLeft,
    Calendar,
    MapPin,
    Clock,
    Loader2,
    FileText,
    Settings,
    Image as ImageIcon
} from 'lucide-react';
import api from '../../../api/client';

const schema = z.object({
    title: z.string().min(5, 'Tiêu đề quá ngắn'),
    description: z.string().min(10, 'Mô tả quá ngắn'),
    content: z.string().optional().nullable(),
    location: z.string().min(3, 'Địa điểm không được để trống'),
    start_date: z.string().min(1, 'Vui lòng chọn ngày bắt đầu'),
    end_date: z.string().optional().nullable(),
    status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']),
});

const CreateEvent = () => {
    const { id } = useParams();
    const isEdit = !!id;
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(isEdit);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm({
        defaultValues: { status: 'upcoming' },
        resolver: zodResolver(schema)
    });

    useEffect(() => {
        if (isEdit) {
            fetchEventDetail();
        }
    }, [id]);

    const fetchEventDetail = async () => {
        try {
            const response = await api.get(`/v1/events/detail/${id}`);
            const data = response.data.data;

            // Format dates for datetime-local input
            const formatDate = (dateStr) => {
                if (!dateStr) return '';
                const d = new Date(dateStr);
                return d.toISOString().slice(0, 16);
            };

            reset({
                title: data.title,
                description: data.description,
                content: data.content || '',
                location: data.location,
                start_date: formatDate(data.start_date),
                end_date: formatDate(data.end_date),
                status: data.status,
            });
            if (data.featured_image) {
                setPreview(data.featured_image);
            }
        } catch (error) {
            console.error('Failed to fetch event detail');
            alert('Không thể tải sự kiện');
            navigate('/admin/events');
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (data[key]) formData.append(key, data[key]);
            });
            if (image) formData.append('featured_image', image);

            if (isEdit) {
                formData.append('_method', 'PUT');
            }

            const url = isEdit ? `/v1/events/${id}` : '/v1/events';
            await api.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            navigate('/admin/events');
        } catch (error) {
            alert('Lưu thất bại: ' + (error.response?.data?.message || 'Có lỗi xảy ra'));
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-semibold">
                    <ArrowLeft size={20} /> Quay lại
                </button>
                <button onClick={handleSubmit(onSubmit)} disabled={isSubmitting} className="btn-primary flex items-center gap-2">
                    {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    {isEdit ? 'Cập nhật sự kiện' : 'Lưu sự kiện'}
                </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-brand-md border border-slate-100">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Tiêu đề sự kiện</label>
                                <input
                                    {...register('title')}
                                    className={`input w-full text-lg font-bold ${errors.title ? 'border-red-500' : ''}`}
                                    placeholder="Ví dụ: Lễ hội Trung Thu 2026..."
                                />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Mô tả ngắn</label>
                                <textarea
                                    {...register('description')}
                                    rows={3}
                                    className={`input w-full ${errors.description ? 'border-red-500' : ''}`}
                                    placeholder="Tóm tắt về mục đích và ý nghĩa sự kiện..."
                                />
                                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Chi tiết chương trình (Không bắt buộc)</label>
                                <textarea
                                    {...register('content')}
                                    rows={8}
                                    className="input w-full"
                                    placeholder="Lịch trình chi tiết, ghi chú cho cư dân..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Settings */}
                    <div className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100">
                        <h3 className="font-bold mb-6 flex items-center gap-2"><Settings size={18} className="text-primary" /> Thiết lập</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700">
                                    <MapPin size={14} /> Địa điểm tổ chức
                                </label>
                                <input {...register('location')} className="input w-full" placeholder="Ví dụ: Công viên trung tâm" />
                                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
                            </div>

                            <div>
                                <label className="text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700">
                                    <Clock size={14} /> Thời gian bắt đầu
                                </label>
                                <input {...register('start_date')} type="datetime-local" className="input w-full" />
                                {errors.start_date && <p className="text-red-500 text-xs mt-1">{errors.start_date.message}</p>}
                            </div>

                            <div>
                                <label className="text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700">
                                    <Clock size={14} /> Kết thúc (Dự kiến)
                                </label>
                                <input {...register('end_date')} type="datetime-local" className="input w-full" />
                            </div>

                            <div>
                                <label className="text-sm font-semibold mb-2 block">Trạng thái</label>
                                <select {...register('status')} className="input w-full">
                                    <option value="upcoming">Sắp diễn ra</option>
                                    <option value="ongoing">Đang diễn ra</option>
                                    <option value="completed">Đã kết thúc</option>
                                    <option value="cancelled">Đã hủy</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100">
                        <h3 className="font-bold mb-4 flex items-center gap-2"><ImageIcon size={18} className="text-secondary" /> Poster sự kiện</h3>
                        <div
                            className="aspect-[4/3] bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center relative transition-all hover:border-secondary cursor-pointer"
                            onClick={() => document.getElementById('event-image').click()}
                        >
                            {preview ? <img src={preview} className="absolute inset-0 w-full h-full object-cover rounded-2xl" /> : <div className="text-center text-slate-400 text-xs"><ImageIcon size={24} className="mx-auto mb-2" /> Tải poster</div>}
                            <input id="event-image" type="file" hidden onChange={(e) => {
                                const f = e.target.files[0];
                                if (f) { setImage(f); setPreview(URL.createObjectURL(f)); }
                            }} />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;
