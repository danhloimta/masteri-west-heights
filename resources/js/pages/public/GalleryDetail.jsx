import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { LayoutGrid, Calendar, ArrowLeft, Maximize2, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const GalleryDetail = () => {
    const { id } = useParams();
    const [gallery, setGallery] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        fetchDetail();
    }, [id]);

    const fetchDetail = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/v1/galleries/${id}`);
            setGallery(response.data.data);
        } catch (error) {
            console.error('Failed to fetch gallery detail');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <PublicLayout>
            <div className="max-w-7xl mx-auto px-4 py-20 space-y-12">
                <div className="text-center space-y-4">
                    <Skeleton className="h-4 w-32 mx-auto" />
                    <Skeleton className="h-12 w-1/2 mx-auto" />
                    <Skeleton className="h-4 w-1/4 mx-auto" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <Skeleton key={i} className="aspect-square rounded-[2rem]" />)}
                </div>
            </div>
        </PublicLayout>
    );

    if (!gallery) return (
        <PublicLayout>
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
                <LayoutGrid size={48} className="text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-400">Không tìm thấy bộ sưu tập</h2>
                <Link to="/gallery" className="text-primary mt-4 font-bold">Quay lại danh sách</Link>
            </div>
        </PublicLayout>
    );

    return (
        <PublicLayout>
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <header className="text-center mb-16 space-y-4">
                        <Link to="/gallery" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-[0.2em] mb-4">
                            <ArrowLeft size={16} /> Quay lại thư viện
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-bold">{gallery.title}</h1>
                        <div className="flex items-center justify-center gap-4 text-slate-400 text-sm">
                            <div className="flex items-center gap-1"><Calendar size={14} /> {gallery.event_date ? new Date(gallery.event_date).toLocaleDateString('vi-VN') : 'Kỷ niệm cư dân'}</div>
                            <div className="h-1 w-1 rounded-full bg-slate-200" />
                            <div>{gallery.images?.length || 0} hình ảnh</div>
                        </div>
                        {gallery.description && (
                            <p className="max-w-2xl mx-auto text-slate-500 leading-relaxed italic">
                                "{gallery.description}"
                            </p>
                        )}
                    </header>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {gallery.images?.map((img, index) => (
                            <motion.div
                                key={img.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="group relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 shadow-brand-md cursor-zoom-in border border-slate-50"
                                onClick={() => setSelectedImage(img)}
                            >
                                <ImageWithSkeleton
                                    src={img.image_path}
                                    alt=""
                                    containerClassName="h-full w-full"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="h-12 w-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
                                        <Maximize2 size={24} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Lightbox */}
                    <AnimatePresence>
                        {selectedImage && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[60] bg-slate-900/95 backdrop-blur-lg p-4 md:p-8 flex flex-col items-center justify-center"
                            >
                                <button
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute top-8 right-8 h-12 w-12 bg-white/10 hover:bg-white/20 text-white rounded-2xl flex items-center justify-center transition-colors shadow-2xl"
                                >
                                    <X size={24} />
                                </button>

                                <img
                                    src={selectedImage.image_path}
                                    className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl"
                                    alt=""
                                />

                                <div className="mt-8 text-center text-white space-y-2">
                                    <h4 className="font-bold text-lg">{selectedImage.caption || gallery.title}</h4>
                                    <p className="text-white/40 text-sm">Masteri West Heights Residences Moments — {gallery.title}</p>
                                    <a
                                        href={selectedImage.image_path}
                                        download
                                        className="inline-flex items-center gap-2 text-primary hover:text-cta transition-colors font-bold text-xs uppercase tracking-widest mt-4"
                                    >
                                        <Download size={14} /> Tải ảnh gốc
                                    </a>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </PublicLayout>
    );
};

export default GalleryDetail;
