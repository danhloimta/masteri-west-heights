import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Image as ImageIcon,
    Edit,
    Trash2,
    Camera,
    LayoutGrid,
    MoreVertical,
    Eye
} from 'lucide-react';
import api from '../../../api/client';
import { Skeleton } from '../../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../../components/ui/ImageWithSkeleton';

const GalleryList = () => {
    const [galleries, setGalleries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGalleries();
    }, []);

    const fetchGalleries = async () => {
        try {
            const response = await api.get('/v1/galleries');
            setGalleries(response.data.data);
        } catch (error) {
            console.error('Failed to fetch galleries');
        } finally {
            setLoading(false);
        }
    };

    const deleteGallery = async (id) => {
        if (!window.confirm('Xóa album này sẽ xóa toàn bộ ảnh bên trong. Bạn chắc chắn chứ?')) return;
        try {
            await api.delete(`/v1/galleries/${id}`);
            setGalleries(galleries.filter(g => g.id !== id));
        } catch (error) {
            alert('Xóa thất bại.');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Tìm kiếm bộ sưu tập..." className="input pl-10 w-full" />
                </div>
                <Link to="/admin/gallery/create" className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Tạo bộ sưu tập
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="aspect-square rounded-3xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : galleries.length === 0 ? (
                <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-slate-200">
                    <Camera size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-500">Chưa có album ảnh nào được tạo.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {galleries.map((gallery) => (
                        <div key={gallery.id} className="group bg-white rounded-3xl shadow-brand-md border border-slate-100 overflow-hidden hover:shadow-brand-lg transition-all relative">
                            <div className="aspect-square relative overflow-hidden">
                                <ImageWithSkeleton
                                    src={gallery.images?.[0]?.image_path}
                                    alt={gallery.title}
                                    containerClassName="h-full w-full"
                                    className="h-full w-full object-cover group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <div className="flex gap-2 w-full">
                                        <Link to={`/admin/gallery/${gallery.id}/edit`} className="bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-primary p-2 rounded-xl flex items-center justify-center transition-all">
                                            <Edit size={16} />
                                        </Link>
                                        <Link to={`/gallery/${gallery.id}`} target="_blank" className="bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-primary p-2 rounded-xl flex items-center justify-center transition-all">
                                            <Eye size={16} />
                                        </Link>
                                        <button
                                            onClick={() => deleteGallery(gallery.id)}
                                            className="bg-white/20 backdrop-blur-md hover:bg-red-500 text-white p-2 rounded-xl flex items-center justify-center transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-slate-600 shadow-sm flex items-center gap-1">
                                    <LayoutGrid size={10} /> {gallery.images?.length || 0} ảnh
                                </span>
                            </div>
                            <div className="p-5">
                                <h4 className="font-bold text-slate-800 truncate">{gallery.title}</h4>
                                <p className="text-xs text-slate-500 mt-1">{gallery.event_date ? new Date(gallery.event_date).toLocaleDateString('vi-VN') : 'N/A'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GalleryList;
