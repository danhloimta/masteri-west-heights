import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Calendar, ChevronRight, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const NewsList = () => {
    const [news, setNews] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchNews();
    }, [selectedCategory, search]);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/v1/categories');
            setCategories(response.data.data || []);
        } catch (error) { }
    };

    const fetchNews = async () => {
        setLoading(true);
        try {
            const params = { status: 'published' };
            if (selectedCategory) params.category = selectedCategory;
            if (search) params.search = search;

            const response = await api.get('/v1/news', { params });
            setNews(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch news');
        } finally {
            setLoading(false);
        }
    };

    return (
        <PublicLayout>
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold mb-4"
                        >
                            Tin Tức & Thông Báo
                        </motion.h1>
                        <p className="text-slate-500">Cập nhật những thông tin mới nhất từ cộng đồng Masteri West Heights Residences</p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 mb-12">
                        {/* Categories & Search */}
                        <div className="w-full md:w-64 space-y-8">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm tin..."
                                    className="input pl-10 w-full"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 px-4">Danh mục</h3>
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className={`w-full text-left px-4 py-2 rounded-xl transition-all font-semibold ${!selectedCategory ? 'bg-primary text-white shadow-brand-sm' : 'hover:bg-primary/5 text-slate-600'}`}
                                >
                                    Tất cả tin
                                </button>
                                {Array.isArray(categories) && categories.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.slug)}
                                        className={`w-full text-left px-4 py-2 rounded-xl transition-all font-semibold ${selectedCategory === cat.slug ? 'bg-primary text-white shadow-brand-sm' : 'hover:bg-primary/5 text-slate-600'}`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* News Grid */}
                        <div className="flex-1">
                            {loading ? (
                                <div className="grid sm:grid-cols-2 gap-8">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="space-y-4">
                                            <Skeleton className="aspect-video rounded-3xl" />
                                            <div className="space-y-2">
                                                <Skeleton className="h-6 w-3/4" />
                                                <Skeleton className="h-4 w-full" />
                                                <Skeleton className="h-4 w-2/3" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : news.length === 0 ? (
                                <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-slate-200">
                                    <Newspaper size={48} className="mx-auto text-slate-200 mb-4" />
                                    <p className="text-slate-500">Không tìm thấy tin tức nào phù hợp.</p>
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-2 gap-8">
                                    {Array.isArray(news) && news.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="group bg-white rounded-3xl shadow-brand-md border border-slate-100 overflow-hidden hover:shadow-brand-lg transition-all"
                                        >
                                            <Link to={`/news/${item.slug}`}>
                                                <div className="relative">
                                                    <ImageWithSkeleton
                                                        src={item.featured_image}
                                                        alt={item.title}
                                                        containerClassName="aspect-video"
                                                        className="h-full w-full object-cover group-hover:scale-110"
                                                        fallback={<div className="h-full w-full flex items-center justify-center text-slate-300 bg-slate-100"><Newspaper size={40} /></div>}
                                                    />
                                                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">
                                                        {item.category?.name}
                                                    </span>
                                                </div>
                                                <div className="p-6 space-y-3">
                                                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                                                        <Calendar size={14} />
                                                        {new Date(item.published_at).toLocaleDateString('vi-VN')}
                                                    </div>
                                                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                                                        {item.excerpt}
                                                    </p>
                                                    <div className="pt-2 flex items-center text-primary font-bold text-sm">
                                                        Xem chi tiết <ChevronRight size={16} />
                                                    </div>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default NewsList;
