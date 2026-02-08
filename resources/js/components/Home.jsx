import React, { useEffect, useState } from 'react';
import {
    Megaphone,
    Newspaper,
    Calendar,
    ChevronRight,
    Building2,
    PhoneCall,
    AlertTriangle,
    FileText,
    LifeBuoy,
    Clock,
    ShieldCheck,
    Waves,
    Dumbbell,
    Car,
    ArrowRight,
    MapPin,
    Search,
    Users,
    Image as ImageIcon,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../api/client';
import PublicLayout from '../layouts/PublicLayout';
import { Skeleton } from './ui/Skeleton';
import { ImageWithSkeleton } from './ui/ImageWithSkeleton';

const iconMap = {
    Waves,
    Dumbbell,
    Car,
    Building2,
    FileText,
    ShieldCheck,
    PhoneCall,
};

const Home = () => {
    const [news, setNews] = useState([]);
    const [events, setEvents] = useState([]);
    const [galleries, setGalleries] = useState([]);
    const [portalData, setPortalData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Feedback form state
    const [feedbackForm, setFeedbackForm] = useState({ name: '', apartment_number: '', content: '' });
    const [submitting, setSubmitting] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [newsRes, eventsRes, galleriesRes, portalRes] = await Promise.all([
                api.get('/v1/categories', { params: { with_news: 1 } }),
                api.get('/v1/events', { params: { per_page: 3 } }),
                api.get('/v1/galleries', { params: { per_page: 3 } }),
                api.get('/v1/portal')
            ]);

            const categorizedNews = (newsRes.data.data || []).filter(cat => cat.latest_news);
            setNews(categorizedNews);
            setEvents(eventsRes.data.data || []);
            setGalleries(galleriesRes.data.data || []);
            setPortalData(portalRes.data);
        } catch (error) {
            console.error('Failed to fetch home data');
        } finally {
            setLoading(false);
        }
    };

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/v1/feedback', feedbackForm);
            setFeedbackMessage({ type: 'success', text: 'Góp ý của bạn đã được gửi thành công!' });
            setFeedbackForm({ name: '', apartment_number: '', content: '' });
        } catch (error) {
            setFeedbackMessage({ type: 'error', text: 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setFeedbackMessage(null), 5000);
        }
    };

    return (
        <PublicLayout>
            {/* COMPACT DASHBOARD HERO */}
            <section className="relative pt-8 pb-16 overflow-hidden bg-slate-50">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                    <img src="/images/bg.jpg" alt="" className="w-full h-full object-cover grayscale" />
                </div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        {/* Welcome & Announcements */}
                        <div className="lg:col-span-8 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-[2.5rem] shadow-brand-xl border border-white/50 relative overflow-hidden"
                            >
                                <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>

                                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                <Building2 size={24} />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Resident Portal</span>
                                        </div>
                                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-3 leading-tight">
                                            Chào bạn tại <span className="text-primary">{portalData?.settings?.site_name || 'Masteri West Heights'}</span>
                                        </h1>
                                        <p className="text-slate-500 font-medium text-lg">Bảng tin điện tử dành riêng cho cư dân tinh hoa</p>
                                    </div>
                                </div>

                                {/* Quick Bulletin Board */}
                                <div className="relative z-10 space-y-4">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Megaphone size={14} className="animate-pulse" /> Thông báo mới nhất
                                    </h3>
                                    <div className="grid gap-3">
                                        {loading ? [1, 2].map(i => <Skeleton key={i} className="h-20 rounded-2xl" />) :
                                            (portalData?.announcements || []).slice(0, 2).map((alert, i) => (
                                                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 hover:bg-white transition-all group cursor-pointer border border-transparent hover:border-primary/10 hover:shadow-brand-sm">
                                                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${alert.type === 'Khẩn cấp' ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'
                                                        }`}>
                                                        {alert.type === 'Khẩn cấp' ? <AlertTriangle size={20} /> : <Megaphone size={20} />}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-bold text-slate-800 truncate group-hover:text-primary transition-colors">{alert.title}</h4>
                                                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                                            <Clock size={12} /> {alert.time || 'Vừa cập nhật'}
                                                        </p>
                                                    </div>
                                                    <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transform group-hover:translate-x-1 transition-all" />
                                                </div>
                                            ))}
                                    </div>
                                    <Link to="/news" className="inline-flex items-center gap-2 text-primary font-bold text-sm mt-4 hover:gap-3 transition-all">
                                        Xem tất cả bảng tin <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </motion.div>

                            {/* Hotline Shortcuts & Decorative Image */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {loading ? [1, 2, 3].map(i => <Skeleton key={i} className="h-28 rounded-3xl" />) :
                                        (portalData?.emergency_contacts || []).slice(0, 3).map((hotline, i) => (
                                            <a
                                                key={i}
                                                href={`tel:${hotline.phone}`}
                                                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-brand-sm hover:shadow-brand-md transition-all group flex flex-col items-center text-center"
                                            >
                                                <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/5 mb-3 transition-all">
                                                    <PhoneCall size={20} />
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 block mb-1">{hotline.label}</span>
                                                <span className="text-sm font-black text-slate-800">{hotline.phone}</span>
                                            </a>
                                        ))}
                                </div>
                                <div className="hidden lg:block h-full min-h-[140px]">
                                    <div className="h-full rounded-[2rem] overflow-hidden shadow-brand-lg relative group">
                                        <img src="/images/2.png" alt="Masteri Luxury" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Facilities Status Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-brand-2xl relative overflow-hidden h-full flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full -mr-16 -mt-16"></div>
                                <div className="relative z-10 flex-1">
                                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center">
                                            <ShieldCheck size={18} />
                                        </div>
                                        Trạng thái Tiện ích
                                    </h2>
                                    <div className="space-y-4">
                                        {loading ? [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-16 rounded-2xl bg-white/5" />) :
                                            (portalData?.facilities || []).map((item) => {
                                                const Icon = iconMap[item.icon] || Building2;
                                                return (
                                                    <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center text-white/60">
                                                                <Icon size={18} />
                                                            </div>
                                                            <span className="font-bold text-sm">{item.name}</span>
                                                        </div>
                                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${item.color_class === 'text-emerald-500' ? 'bg-emerald-500/10 text-emerald-400' :
                                                            item.color_class === 'text-amber-500' ? 'bg-amber-500/10 text-amber-400' :
                                                                'bg-red-500/10 text-red-400'
                                                            }`}>
                                                            {item.status}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                    </div>
                                </div>
                                <div className="mt-8 relative z-10">
                                    <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-brand-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
                                        Đặt tiện ích ngay <ArrowRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* COMMUNITY CORNER */}
            <section id="community" className="py-16 bg-white border-y border-slate-100 scroll-mt-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-16">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                <Users size={28} />
                            </div>
                            <div>
                                <h2 className="text-4xl font-bold">Góc Cộng Đồng</h2>
                                <p className="text-slate-500 mt-1">Nơi lưu giữ hơi thở nhịp sống tại Masteri West Heights</p>
                            </div>
                        </div>
                        <Link to="/news" className="btn-secondary flex items-center gap-2 group">
                            Xem tất cả <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? [1, 2, 3].map(i => (
                            <div key={i} className="space-y-4">
                                <Skeleton className="aspect-video rounded-3xl" />
                                <Skeleton className="h-6 w-3/4" />
                            </div>
                        )) : (news || []).map((category) => (
                            <Link key={category.id} to={`/news/${category.latest_news?.slug}`} className="group bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-brand-md hover:shadow-brand-xl transition-all border border-slate-100 flex flex-col">
                                <div className="aspect-video relative overflow-hidden">
                                    <ImageWithSkeleton src={category.latest_news?.featured_image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase text-primary tracking-widest border border-primary/10">{category.name}</span>
                                    </div>
                                </div>
                                <div className="p-8 pb-10">
                                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2 leading-tight mb-4">{category.latest_news?.title}</h3>
                                    <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">{category.latest_news?.excerpt}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* UPCOMING EVENTS */}
            {!loading && events.length > 0 && (
                <section className="py-16 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex items-center justify-between mb-16">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 bg-cta/10 rounded-2xl flex items-center justify-center text-cta">
                                    <Calendar size={28} />
                                </div>
                                <div>
                                    <h2 className="text-4xl font-bold">Sự Kiện Sắp Tới</h2>
                                    <p className="text-slate-500 mt-1">Đừng bỏ lỡ những hoạt động cộng đồng thú vị</p>
                                </div>
                            </div>
                            <Link to="/events" className="btn-secondary flex items-center gap-2 group">
                                Lịch sự kiện <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {events.map((event) => (
                                <Link key={event.id} to={`/events/${event.slug}`} className="group bg-white rounded-[2.5rem] p-8 hover:bg-slate-50 border border-slate-100 shadow-brand-md transition-all">
                                    <div className="flex gap-6 items-start">
                                        <div className="h-20 w-16 bg-cta text-white rounded-2xl flex flex-col items-center justify-center font-bold shadow-cta-lg">
                                            <span className="text-[10px] uppercase tracking-widest opacity-80 mb-1">{new Date(event.start_date).toLocaleString('vi-VN', { month: 'short' })}</span>
                                            <span className="text-2xl leading-none">{new Date(event.start_date).getDate()}</span>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                                                <MapPin size={12} className="text-cta" /> {event.location || 'Masteri West Heights Hub'}
                                            </div>
                                            <h4 className="text-xl font-bold text-slate-800 line-clamp-2 leading-tight group-hover:text-cta transition-colors">
                                                {event.title}
                                            </h4>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* GALLERY */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-2">Khoảnh Khắc {portalData?.settings?.site_name || 'Masteri West Heights'}</h2>
                            <p className="text-slate-500">Người {portalData?.settings?.site_name || 'Masteri West Heights'} - Cuộc sống trọn vẹn trong từng khung hình</p>
                        </div>
                        <Link to="/gallery" className="btn-primary">Khám phá bộ sưu tập</Link>
                    </div>

                    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                        {loading ? [1, 2, 3].map(i => (
                            <div key={i} className="break-inside-avoid space-y-4">
                                <Skeleton className="w-full h-64 rounded-3xl" />
                                <Skeleton className="h-6 w-3/4 rounded-lg" />
                            </div>
                        )) : galleries.map((gal) => (
                            <Link
                                key={gal.id}
                                to={`/gallery/${gal.id}`}
                                className="group break-inside-avoid flex flex-col bg-white rounded-[2rem] border border-slate-100 shadow-brand-md hover:shadow-brand-xl transition-all duration-500 overflow-hidden"
                            >
                                <div className="relative overflow-hidden bg-slate-50">
                                    <ImageWithSkeleton
                                        src={gal.images?.[0]?.image_path}
                                        alt={gal.title}
                                        className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute top-4 right-4 z-10">
                                        <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm border border-white/50 flex items-center gap-1.5">
                                            <ImageIcon size={12} /> {gal.images?.length || 0}
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3">
                                        <Calendar size={12} className="text-primary" />
                                        {new Date(gal.created_at).toLocaleDateString('vi-VN')}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors leading-tight">
                                        {gal.title}
                                    </h3>
                                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                        {gal.description || 'Kỷ niệm đáng nhớ cùng cộng đồng Masteri West Heights.'}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* HANDBOOK */}
            <section id="handbook" className="py-16 bg-white scroll-mt-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                                <FileText size={12} /> Tra cứu nhanh
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Sổ tay cư dân số</h2>
                            <p className="text-slate-500 text-lg">Mọi quy trình, biểu phí và thông tin pháp lý thu nhỏ trong tầm tay bạn.</p>
                        </div>
                        <Link to="/handbook" className="btn-secondary whitespace-nowrap">Xem tất cả tài liệu</Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {loading ? [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-72 rounded-[2.5rem]" />) :
                            (portalData?.handbooks || []).map((item, i) => {
                                const Icon = iconMap[item.icon] || FileText;
                                const colors = [
                                    'bg-blue-50 text-blue-600',
                                    'bg-emerald-50 text-emerald-600',
                                    'bg-amber-50 text-amber-600',
                                    'bg-rose-50 text-rose-600'
                                ];
                                const colorClass = colors[i % colors.length];

                                return (
                                    <Link
                                        key={i}
                                        to={item.external_link || '#'}
                                        className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-brand-sm hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500"
                                    >
                                        <div className={`h-16 w-16 ${colorClass} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                            <Icon size={32} />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                                        <p className="text-sm text-slate-500 leading-relaxed mb-8 line-clamp-3">{item.description}</p>
                                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                                            Chi tiết <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </Link>
                                );
                            })}
                    </div>
                </div>
            </section>

            {/* FEEDBACK SECTION */}
            <section id="contact" className="py-16 bg-slate-50 scroll-mt-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-brand-2xl border border-slate-100 grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
                                <LifeBuoy size={32} />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 mb-6">Chúng tôi luôn lắng nghe cư dân</h2>
                            <p className="text-slate-500 text-lg leading-relaxed mb-8">
                                Phản hồi của bạn giúp chúng tôi cải thiện chất lượng dịch vụ và không gian sống tại {portalData?.settings?.site_name || 'Masteri West Heights'}.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50">
                                    <div className="h-10 w-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                                        <Clock size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700 text-sm">Xử lý phản hồi trong 24h</span>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50">
                                    <div className="h-10 w-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                                        <PhoneCall size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700 text-sm">Hotline CSKH: 1900 8888</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100">
                            <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Họ tên</label>
                                        <input
                                            required
                                            type="text"
                                            value={feedbackForm.name}
                                            onChange={e => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                                            className="w-full p-4 md:p-5 bg-white border border-slate-200 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            placeholder="Tên của bạn"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Số căn hộ</label>
                                        <input
                                            required
                                            type="text"
                                            value={feedbackForm.apartment_number}
                                            onChange={e => setFeedbackForm({ ...feedbackForm, apartment_number: e.target.value })}
                                            className="w-full p-4 md:p-5 bg-white border border-slate-200 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                            placeholder="VD: A1-2005"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Nội dung góp ý</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={feedbackForm.content}
                                        onChange={e => setFeedbackForm({ ...feedbackForm, content: e.target.value })}
                                        className="w-full p-4 md:p-5 bg-white border border-slate-200 rounded-2xl focus:ring-2 ring-primary outline-none transition-all resize-none"
                                        placeholder="Bạn muốn phản ánh điều gì?..."
                                    />
                                </div>
                                <button
                                    disabled={submitting}
                                    className="w-full bg-slate-900 text-white py-5 rounded-2xl text-lg font-bold shadow-brand-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                                >
                                    {submitting ? <Loader2 className="animate-spin" /> : 'Gửi phản hồi ngay'}
                                </button>
                                <AnimatePresence>
                                    {feedbackMessage && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className={`p-4 rounded-2xl text-center font-bold text-sm ${feedbackMessage.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                                                }`}
                                        >
                                            {feedbackMessage.text}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default Home;
