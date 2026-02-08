import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ChevronRight, PlayCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../api/client';
import PublicLayout from '../../layouts/PublicLayout';
import { Skeleton } from '../../components/ui/Skeleton';
import { ImageWithSkeleton } from '../../components/ui/ImageWithSkeleton';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await api.get('/v1/events');
            setEvents(response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch events');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIndicator = (status) => {
        switch (status) {
            case 'upcoming':
                return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit"><Clock size={12} /> Sắp diễn ra</span>;
            case 'ongoing':
                return <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit animate-pulse"><PlayCircle size={12} /> Đang diễn ra</span>;
            case 'completed':
                return <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit"><CheckCircle size={12} /> Đã kết thúc</span>;
            default:
                return null;
        }
    };

    return (
        <PublicLayout>
            <section className="py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-bold mb-4"
                        >
                            Sự Kiện Cộng Đồng
                        </motion.h1>
                        <p className="text-slate-500 max-w-2xl mx-auto">Cùng tham gia các hoạt động gắn kết cư dân, xây dựng nếp sống văn minh và sẻ chia niềm vui tại Masteri West Heights Residences.</p>
                    </div>

                    <div className="space-y-8">
                        {loading ? (
                            [1, 2, 3].map(i => (
                                <div key={i} className="bg-white p-8 rounded-[2rem] shadow-brand-md border border-slate-100 flex flex-col md:flex-row gap-8">
                                    <Skeleton className="md:w-32 h-32 rounded-xl" />
                                    <div className="flex-1 space-y-4 py-2">
                                        <Skeleton className="h-4 w-32" />
                                        <Skeleton className="h-8 w-3/4" />
                                        <Skeleton className="h-4 w-full" />
                                    </div>
                                    <Skeleton className="md:w-48 h-12 rounded-xl self-center" />
                                </div>
                            ))
                        ) : events.length === 0 ? (
                            <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-slate-200">
                                <Calendar size={48} className="mx-auto text-slate-200 mb-4" />
                                <p className="text-slate-500">Hiện chưa có sự kiện nào được công bố.</p>
                            </div>
                        ) : (
                            Array.isArray(events) && events.map((event, index) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group flex flex-col md:flex-row gap-8 bg-white p-8 rounded-[2rem] shadow-brand-md border border-slate-100 hover:shadow-brand-xl transition-all relative overflow-hidden"
                                >
                                    {/* Date Column */}
                                    <div className="flex flex-col items-center justify-center md:w-32 flex-shrink-0 text-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-8">
                                        <div className="text-5xl font-bold text-primary leading-none">
                                            {new Date(event.start_date).getDate()}
                                        </div>
                                        <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mt-2">
                                            Tháng {new Date(event.start_date).getMonth() + 1}
                                        </div>
                                        <div className="text-sm font-semibold text-slate-600 mt-1">
                                            {new Date(event.start_date).getFullYear()}
                                        </div>
                                    </div>

                                    {/* Info Column */}
                                    <div className="flex-1 space-y-4">
                                        <div className="flex flex-wrap items-center gap-3">
                                            {getStatusIndicator(event.status)}
                                            {event.location && (
                                                <div className="flex items-center gap-1 text-xs text-slate-400 font-bold uppercase tracking-wider">
                                                    <MapPin size={12} /> {event.location}
                                                </div>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
                                            {event.title}
                                        </h3>
                                        <p className="text-slate-500 line-clamp-2 leading-relaxed">
                                            {event.description}
                                        </p>
                                        <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-500 pt-2">
                                            <div className="flex items-center gap-2">
                                                <Clock size={16} className="text-primary" />
                                                <span>{new Date(event.start_date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                            {event.end_date && (
                                                <div className="flex items-center gap-2">
                                                    <span className="text-slate-300">—</span>
                                                    <span>{new Date(event.end_date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Column */}
                                    <div className="md:w-48 flex items-center justify-center">
                                        <Link
                                            to={`/events/${event.slug}`}
                                            className="btn-primary w-full shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                        >
                                            Xem chi tiết <ChevronRight size={18} />
                                        </Link>
                                    </div>

                                    {/* Hover Graphic */}
                                    <div className="absolute -right-12 -bottom-12 h-32 w-32 bg-primary/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default EventList;
