import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageIcon, LayoutGrid, Calendar, ChevronRight, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const GalleryList = () => {
    const [galleries, setGalleries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGalleries();
    }, []);

    const fetchGalleries = async () => {
        setLoading(true);
        try {
            const response = await api.get('/v1/galleries');
            setGalleries(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch galleries');
        } finally {
            setLoading(false);
        }
    };

    return (
        <PublicLayout>
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-bold mb-4"
                        >
                            Khoảnh Khắc Masteri West Heights
                        </motion.h1>
                        <p className="text-slate-500 max-w-2xl mx-auto">Lưu giữ những kỷ niệm đẹp và các hoạt động ý nghĩa của cộng đồng cư dân Masteri West Heights Residences.</p>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="space-y-4">
                                    <Skeleton className="aspect-square rounded-[2.5rem]" />
                                    <Skeleton className="h-6 w-3/4 mx-auto" />
                                </div>
                            ))}
                        </div>
                    ) : galleries.length === 0 ? (
                        <div className="bg-white rounded-[2.5rem] p-24 text-center border border-dashed border-slate-200">
                            <Camera size={48} className="mx-auto text-slate-200 mb-4" />
                            <p className="text-slate-500">Chưa có hình ảnh nào trong thư viện.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {Array.isArray(galleries) && galleries.map((gallery, index) => (
                                <motion.div
                                    key={gallery.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-brand-md border border-slate-100 hover:shadow-brand-xl transition-all"
                                >
                                    <Link to={`/gallery/${gallery.id}`}>
                                        <div className="aspect-square relative overflow-hidden">
                                            <ImageWithSkeleton
                                                src={gallery.images?.[0]?.image_path}
                                                alt={gallery.title}
                                                containerClassName="h-full w-full"
                                                className="h-full w-full object-cover group-hover:scale-110"
                                            />

                                            {/* Overlay Info */}                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex flex-col justify-end p-8 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-2">
                                                    <LayoutGrid size={14} /> {gallery.images?.length || 0} hình ảnh
                                                </div>
                                                <h3 className="text-2xl font-bold mb-2">{gallery.title}</h3>
                                                <div className="flex items-center gap-2 text-sm text-slate-300">
                                                    <Calendar size={14} /> {gallery.event_date ? new Date(gallery.event_date).toLocaleDateString('vi-VN') : 'Mới cập nhật'}
                                                </div>
                                            </div>

                                            {/* Static Badge */}
                                            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-600 shadow-brand-sm group-hover:hidden flex items-center gap-1">
                                                <LayoutGrid size={12} className="text-primary" /> {gallery.images?.length || 0}
                                            </div>
                                        </div>
                                        <div className="p-8 text-center group-hover:opacity-0 transition-opacity">
                                            <h3 className="text-xl font-bold text-slate-800 truncate">{gallery.title}</h3>
                                            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-bold italic">
                                                {gallery.event_date ? new Date(gallery.event_date).toLocaleDateString('vi-VN') : 'Kỷ niệm cư dân'}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
};

export default GalleryList;
