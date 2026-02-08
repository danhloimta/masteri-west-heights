import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ChevronRight, User, Eye, ArrowLeft, Newspaper } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const NewsDetail = () => {
    const { slug } = useParams();
    const [item, setItem] = useState(null);
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDetail();
    }, [slug]);

    const fetchDetail = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/v1/news/${slug}`);
            setItem(response.data.data);

            // Fetch related news (simplified: same category)
            const relatedRes = await api.get('/v1/news', {
                params: {
                    category: response.data.data.category?.slug,
                    per_page: 3,
                    status: 'published'
                }
            });
            setRelated(relatedRes.data.data.filter(n => n.id !== response.data.data.id));
        } catch (error) {
            console.error('Failed to fetch news detail');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <PublicLayout>
            <div className="max-w-4xl mx-auto px-4 py-20 space-y-12">
                <div className="space-y-4 text-center">
                    <Skeleton className="h-10 w-3/4 mx-auto" />
                    <Skeleton className="h-4 w-1/4 mx-auto" />
                </div>
                <Skeleton className="aspect-video rounded-[2.5rem]" />
                <div className="space-y-6">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        </PublicLayout>
    );

    if (!item) return (
        <PublicLayout>
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
                <Newspaper size={48} className="text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-400">Không tìm thấy bài viết</h2>
                <Link to="/news" className="text-primary mt-4 font-bold">Quay lại danh sách</Link>
            </div>
        </PublicLayout>
    );

    return (
        <PublicLayout>
            <article className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-8">
                        <Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link>
                        <ChevronRight size={12} />
                        <Link to="/news" className="hover:text-primary transition-colors">Tin tức</Link>
                        <ChevronRight size={12} />
                        <span className="text-slate-600 truncate max-w-[200px]">{item.title}</span>
                    </nav>

                    <header className="mb-12 text-center">
                        <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            {item.category?.name}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            {item.title}
                        </h1>
                        <div className="flex items-center justify-center flex-wrap gap-6 text-slate-500 text-sm">
                            <div className="flex items-center gap-2"><Calendar size={16} /> {new Date(item.published_at).toLocaleDateString('vi-VN')}</div>
                            <div className="flex items-center gap-2"><User size={16} /> {item.creator?.name}</div>
                            <div className="flex items-center gap-2"><Eye size={16} /> {item.view_count} lượt xem</div>
                        </div>
                    </header>

                    {item.featured_image && (
                        <ImageWithSkeleton
                            src={item.featured_image}
                            alt={item.title}
                            containerClassName="mb-12 rounded-3xl overflow-hidden shadow-brand-xl border border-slate-100"
                            className="w-full object-cover"
                        />
                    )}

                    <div className="prose prose-lg max-w-none prose-slate prose-headings:font-heading prose-headings:text-slate-800 prose-p:text-slate-600 prose-p:leading-relaxed font-body">
                        {/* Splitting content by newlines for basic formatting since we don't have a rich text editor yet */}
                        {item.content.split('\n').map((para, i) => para.trim() && <p key={i}>{para}</p>)}
                    </div>

                    <div className="mt-20 pt-12 border-t border-slate-100 italic text-slate-400 text-sm text-center">
                        Tin tức được phát hành bởi Ban Quản Lý Masteri West Heights Residences
                    </div>

                    {/* Related News */}
                    {related.length > 0 && (
                        <section className="mt-24">
                            <h3 className="text-2xl font-bold mb-8">Tin tức liên quan</h3>
                            <div className="grid sm:grid-cols-3 gap-6">
                                {related.map(rel => (
                                    <Link key={rel.id} to={`/news/${rel.slug}`} className="group block space-y-3">
                                        <ImageWithSkeleton
                                            src={rel.featured_image}
                                            alt={rel.title}
                                            containerClassName="aspect-video bg-slate-100 rounded-2xl overflow-hidden shadow-brand-sm"
                                            className="h-full w-full object-cover group-hover:scale-110"
                                        />
                                        <h4 className="font-bold group-hover:text-primary transition-colors line-clamp-2">{rel.title}</h4>
                                        <div className="text-xs text-slate-400">{new Date(rel.published_at).toLocaleDateString('vi-VN')}</div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="mt-16 text-center">
                        <Link to="/news" className="btn-secondary inline-flex items-center gap-2">
                            <ArrowLeft size={18} /> Quay lại danh sách tin
                        </Link>
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
};

export default NewsDetail;
