import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Save,
    ArrowLeft,
    Upload,
    X,
    Image as ImageIcon,
    Loader2,
    PlusCircle
} from 'lucide-react';
import api from '../../../api/client';

const schema = z.object({
    title: z.string().min(5, 'Tiêu đề album quá ngắn'),
    description: z.string().optional(),
    event_date: z.string().optional().nullable(),
});

const CreateGallery = () => {
    const { id } = useParams();
    const isEdit = !!id;
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(isEdit);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [existingImages, setExistingImages] = useState([]);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(schema)
    });

    useEffect(() => {
        if (isEdit) {
            fetchGallery();
        }
    }, [id]);

    const fetchGallery = async () => {
        try {
            const response = await api.get(`/v1/galleries/detail/${id}`);
            const data = response.data.data;
            reset({
                title: data.title,
                description: data.description || '',
                event_date: data.event_date || '',
            });
            setExistingImages(data.images || []);
        } catch (error) {
            console.error('Failed to fetch gallery');
            alert('Không thể tải thông tin album');
            navigate('/admin/gallery');
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setSelectedFiles([...selectedFiles, ...files]);
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviews([...previews, ...newPreviews]);
        }
    };

    const removeFile = (index) => {
        const updatedFiles = [...selectedFiles];
        updatedFiles.splice(index, 1);
        setSelectedFiles(updatedFiles);

        const updatedPreviews = [...previews];
        URL.revokeObjectURL(updatedPreviews[index]);
        updatedPreviews.splice(index, 1);
        setPreviews(updatedPreviews);
    };

    const deleteExistingImage = async (imageId) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa ảnh này?')) return;
        try {
            await api.delete(`/v1/galleries/images/${imageId}`);
            setExistingImages(existingImages.filter(img => img.id !== imageId));
        } catch (error) {
            alert('Xóa ảnh thất bại.');
        }
    };

    const onSubmit = async (data) => {
        if (!isEdit && selectedFiles.length === 0) {
            alert('Vui lòng chọn ít nhất một hình ảnh');
            return;
        }

        setIsSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('title', data.title);
            if (data.description) formData.append('description', data.description);
            if (data.event_date) formData.append('event_date', data.event_date);

            if (isEdit) {
                formData.append('_method', 'PUT'); // Laravel requirement for multipart PUT
            }

            selectedFiles.forEach((file, index) => {
                formData.append('images[]', file);
                formData.append(`captions[${index}]`, `${data.title} - ${index + 1}`);
            });

            const url = isEdit ? `/v1/galleries/${id}` : '/v1/galleries';
            await api.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            navigate('/admin/gallery');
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
                    {isEdit ? 'Cập nhật album' : 'Lưu album'}
                </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100 sticky top-24">
                        <h3 className="font-bold mb-6 text-lg">Thông tin Album</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-slate-700">Tiêu đề Album</label>
                                <input
                                    {...register('title')}
                                    className={`input w-full ${errors.title ? 'border-red-500' : ''}`}
                                    placeholder="Ví dụ: Khoảnh khắc xuân Masteri West Heights"
                                />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2 text-slate-700">Mô tả (Không bắt buộc)</label>
                                <textarea {...register('description')} rows={3} className="input w-full" placeholder="Giới thiệu về bộ sưu tập..." />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2 text-slate-700">Ngày diễn ra</label>
                                <input {...register('event_date')} type="date" className="input w-full" />
                            </div>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-brand-md border border-slate-100 min-h-[400px]">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-bold text-lg">
                                Hình ảnh bộ sưu tập ({isEdit ? (existingImages.length + selectedFiles.length) : selectedFiles.length})
                            </h3>
                            <button
                                onClick={() => document.getElementById('gallery-upload').click()}
                                className="text-primary hover:text-secondary font-bold flex items-center gap-2"
                            >
                                <PlusCircle size={20} /> Thêm ảnh
                            </button>
                        </div>

                        {/* Existing Images (if editing) */}
                        {isEdit && existingImages.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 pb-8 border-b border-slate-100">
                                {existingImages.map((img) => (
                                    <div key={img.id} className="aspect-square relative rounded-2xl overflow-hidden shadow-brand-sm group">
                                        <img src={img.image_path} className="h-full w-full object-cover" alt="" />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <button
                                            onClick={() => deleteExistingImage(img.id)}
                                            className="absolute top-2 right-2 h-8 w-8 bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 shadow-lg"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {previews.length === 0 && (!isEdit || existingImages.length === 0) ? (
                            <div
                                className="aspect-video bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all group"
                                onClick={() => document.getElementById('gallery-upload').click()}
                            >
                                <div className="h-16 w-16 bg-white rounded-2xl shadow-brand-sm flex items-center justify-center text-slate-300 group-hover:text-primary transition-colors mb-4">
                                    <Upload size={32} />
                                </div>
                                <p className="font-bold text-slate-500">Chưa có ảnh nào được chọn</p>
                                <p className="text-sm text-slate-400 mt-1">Nhấp để tải lên nhiều hình ảnh cùng lúc</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {previews.map((src, index) => (
                                    <div key={index} className="aspect-square relative rounded-2xl overflow-hidden group shadow-brand-sm border-2 border-primary/20">
                                        <img src={src} className="h-full w-full object-cover" alt="" />
                                        <button
                                            onClick={() => removeFile(index)}
                                            className="absolute top-2 right-2 h-8 w-8 bg-black/50 backdrop-blur-md text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                                        >
                                            <X size={16} />
                                        </button>
                                        <div className="absolute bottom-2 left-2 bg-primary/90 text-white text-[8px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Mới</div>
                                    </div>
                                ))}
                                <div
                                    className="aspect-square border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all group"
                                    onClick={() => document.getElementById('gallery-upload').click()}
                                >
                                    <PlusCircle size={32} className="text-slate-200 group-hover:text-primary mb-2" />
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Thêm ảnh</span>
                                </div>
                            </div>
                        )}
                        <input
                            id="gallery-upload"
                            type="file"
                            multiple
                            hidden
                            onChange={handleFileChange}
                            accept="image/*"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateGallery;
