import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Save,
    ArrowLeft,
    Image as ImageIcon,
    Upload,
    Loader2,
    CheckCircle
} from 'lucide-react';
import api from '../../../api/client';

const schema = z.object({
    title: z.string().min(5, 'Tiêu đề quá ngắn'),
    category_id: z.string().min(1, 'Vui lòng chọn danh mục'),
    excerpt: z.string().max(255, 'Tóm tắt không quá 255 ký tự').optional(),
    content: z.string().min(10, 'Nội dung quá ngắn'),
    status: z.enum(['draft', 'published']),
});

const CreateNews = () => {
    const { id } = useParams();
    const isEdit = !!id;
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [preview, setPreview] = useState(null);
    const [image, setImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(isEdit);

    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm({
        defaultValues: { status: 'draft' },
        resolver: zodResolver(schema)
    });

    useEffect(() => {
        fetchCategories();
        if (isEdit) {
            fetchNewsDetail();
        }
    }, [id]);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/v1/categories');
            setCategories(response.data.data);
        } catch (error) {
            console.error('Failed to fetch categories');
        }
    };

    const fetchNewsDetail = async () => {
        try {
            const response = await api.get(`/v1/news/detail/${id}`);
            const data = response.data.data;
            reset({
                title: data.title,
                category_id: data.category?.id.toString() || '',
                excerpt: data.excerpt || '',
                content: data.content || '',
                status: data.status,
            });
            if (data.featured_image) {
                setPreview(data.featured_image);
            }
        } catch (error) {
            console.error('Failed to fetch news detail');
            alert('Không thể tải tin tức');
            navigate('/admin/news');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => formData.append(key, data[key]));
            if (image) formData.append('featured_image', image);

            if (isEdit) {
                formData.append('_method', 'PUT');
            }

            const url = isEdit ? `/v1/news/${id}` : '/v1/news';
            await api.post(url, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            navigate('/admin/news');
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
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-semibold"
                >
                    <ArrowLeft size={20} /> Quay lại
                </button>
                <div className="flex gap-3">
                    <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isSubmitting}
                        className="btn-primary flex items-center gap-2"
                    >
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {isEdit ? 'Cập nhật tin tức' : 'Lưu tin tức'}
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-brand-md border border-slate-100">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Tiêu đề tin tức</label>
                                <input
                                    {...register('title')}
                                    className={`input w-full text-lg font-bold ${errors.title ? 'border-red-500' : ''}`}
                                    placeholder="Nhập tiêu đề hấp dẫn..."
                                />
                                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Tóm tắt ngắn</label>
                                <textarea
                                    {...register('excerpt')}
                                    rows={2}
                                    className="input w-full"
                                    placeholder="Một vài dòng giới thiệu về tin tức..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Nội dung chi tiết</label>
                                <textarea
                                    {...register('content')}
                                    rows={12}
                                    className={`input w-full font-body ${errors.content ? 'border-red-500' : ''}`}
                                    placeholder="Nội dung chính của bài viết..."
                                />
                                {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar options */}
                <div className="space-y-6">
                    {/* Publishing */}
                    <div className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <CheckCircle size={18} className="text-emerald-500" /> Xuất bản
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Danh mục</label>
                                <select
                                    {...register('category_id')}
                                    className="input w-full"
                                >
                                    <option value="">Chọn danh mục</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Trạng thái</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <label className={`cursor-pointer p-3 border rounded-xl flex items-center justify-center gap-2 transition-all ${watch('status') === 'draft' ? 'bg-slate-100 border-slate-400 font-bold' : 'border-slate-200 text-slate-400'}`}>
                                        <input type="radio" {...register('status')} value="draft" className="hidden" />
                                        Bản nháp
                                    </label>
                                    <label className={`cursor-pointer p-3 border rounded-xl flex items-center justify-center gap-2 transition-all ${watch('status') === 'published' ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-bold' : 'border-slate-200 text-slate-400'}`}>
                                        <input type="radio" {...register('status')} value="published" className="hidden" />
                                        Công khai
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="bg-white p-6 rounded-3xl shadow-brand-md border border-slate-100">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <ImageIcon size={18} className="text-primary" /> Ảnh đại diện
                        </h3>
                        <div
                            className="aspect-video bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary transition-colors"
                            onClick={() => document.getElementById('image-upload').click()}
                        >
                            {preview ? (
                                <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                            ) : (
                                <>
                                    <Upload size={24} className="text-slate-300 mb-2" />
                                    <span className="text-xs text-slate-400">Tải ảnh lên</span>
                                </>
                            )}
                            <input
                                id="image-upload"
                                type="file"
                                hidden
                                onChange={handleImageChange}
                                accept="image/*"
                            />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateNews;
