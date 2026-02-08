import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ArrowLeft, Building2, User, PlayCircle, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const EventDetail = () => {
    const { slug } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDetail();
    }, [slug]);

    const fetchDetail = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/v1/events/${slug}`);
            setEvent(response.data.data);
        } catch (error) {
            console.error('Failed to fetch event detail');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <PublicLayout>
            <div className="max-w-6xl mx-auto px-4 py-20 grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="aspect-video rounded-[2.5rem]" />
                    <Skeleton className="h-40 w-full rounded-2xl" />
                </div>
                <div className="space-y-6">
                    <Skeleton className="h-[400px] rounded-3xl" />
                    <Skeleton className="h-32 rounded-3xl" />
                </div>
            </div>
        </PublicLayout>
    );

    if (!event) return (
        <PublicLayout>
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
                <Calendar size={48} className="text-slate-200 mb-4" />
                <h2 className="text-2xl font-bold text-slate-400">Không tìm thấy sự kiện</h2>
                <Link to="/events" className="text-primary mt-4 font-bold">Quay lại danh sách</Link>
            </div>
        </PublicLayout>
    );

    return (
        <PublicLayout>
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <button onClick={() => window.history.back()} className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-bold mb-12">
                        <ArrowLeft size={18} /> Quay lại
                    </button>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-12">
                            <header>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                        {event.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang diễn ra'}
                                    </span>
                                    <span className="text-slate-400 text-sm font-medium">Bản tin cư dân</span>
                                </div>
                                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                                    {event.title}
                                </h1>
                            </header>

                            {event.featured_image && (
                                <ImageWithSkeleton
                                    src={event.featured_image}
                                    alt={event.title}
                                    containerClassName="rounded-[2.5rem] overflow-hidden shadow-brand-xl border border-slate-100 aspect-video"
                                    className="w-full h-full object-cover"
                                />
                            )}

                            <div className="prose prose-lg max-w-none prose-slate font-body shadow-brand-sm bg-white p-8 md:p-12 rounded-[2rem] border border-slate-50">
                                <h3 className="font-heading text-2xl font-bold mb-6">Mô tả sự kiện</h3>
                                <p className="text-slate-600 mb-8 leading-relaxed italic border-l-4 border-primary pl-6">
                                    {event.description}
                                </p>
                                <div className="mt-8">
                                    {event.content ? (
                                        event.content.split('\n').map((para, i) => para.trim() && <p key={i} className="mb-4">{para}</p>)
                                    ) : (
                                        <p className="text-slate-400">Thông tin chương trình chi tiết sẽ được cập nhật sớm nhất.</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <div className="bg-white p-8 rounded-[2rem] shadow-brand-md border border-slate-100 sticky top-32">
                                <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
                                    <CalendarCheck size={20} className="text-primary" /> Thông tin tham dự
                                </h4>

                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                                            <Calendar className="text-primary" size={20} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Ngày diễn ra</div>
                                            <div className="font-bold text-slate-800">{new Date(event.start_date).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}</div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                                            <Clock className="text-primary" size={20} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Thời gian</div>
                                            <div className="font-bold text-slate-800">
                                                {new Date(event.start_date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                                                {event.end_date && ` - ${new Date(event.end_date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="text-primary" size={20} />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Địa điểm</div>
                                            <div className="font-bold text-slate-800">{event.location || 'Tại chung cư Masteri West Heights'}</div>
                                        </div>
                                    </div>

                                    <div className="pt-8 space-y-4">
                                        <button className="btn-primary w-full py-4 text-lg shadow-lg shadow-primary/20">Đăng ký tham gia</button>
                                        <div className="text-center text-xs text-slate-400">
                                            Có {Math.floor(Math.random() * 50) + 10} cư dân đã đăng ký
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                                <h4 className="font-bold mb-4">Hỗ trợ cư dân</h4>
                                <p className="text-sm text-slate-400 mb-6">Nếu bạn có thắc mắc hoặc cần hỗ trợ về sự kiện này, vui lòng liên hệ:</p>
                                <div className="space-y-4 text-sm font-bold">
                                    <div className="flex items-center gap-2 text-cta"><PlayCircle size={16} /> Hotline: 1900 123 456</div>
                                    <div className="flex items-center gap-2 text-primary/80"><Building2 size={16} /> Văn phòng Tòa A</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default EventDetail;
