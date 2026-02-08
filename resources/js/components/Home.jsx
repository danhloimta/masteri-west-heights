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
    Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../api/client';
import PublicLayout from '../layouts/PublicLayout';
import { Skeleton } from './ui/Skeleton';
import { ImageWithSkeleton } from './ui/ImageWithSkeleton';

const Home = () => {
    const [news, setNews] = useState([]);
    const [events, setEvents] = useState([]);
    const [galleries, setGalleries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [newsRes, eventsRes, galleriesRes] = await Promise.all([
                api.get('/v1/categories', { params: { with_news: 1 } }),
                api.get('/v1/events', { params: { per_page: 3 } }),
                api.get('/v1/galleries', { params: { per_page: 3 } })
            ]);
            // Filter categories that actually have news
            const categorizedNews = (newsRes.data.data || []).filter(cat => cat.latest_news);
            setNews(categorizedNews);
            setEvents(eventsRes.data.data || []);
            setGalleries(galleriesRes.data.data || []);
        } catch (error) {
            console.error('Failed to fetch home data');
        } finally {
            setLoading(false);
        }
    };

    const facilityStatus = [
        { name: 'Bể bơi', status: 'Mở cửa', color: 'text-emerald-500', icon: Waves },
        { name: 'Phòng Gym', status: 'Đang hoạt động', color: 'text-emerald-500', icon: Dumbbell },
        { name: 'Hầm xe B1/B2', status: 'Còn chỗ', color: 'text-emerald-500', icon: Car },
        { name: 'Thang máy', status: 'Bình thường', color: 'text-emerald-500', icon: Building2 },
    ];

    const emergencyHotlines = [
        { label: 'An ninh / Bảo vệ', phone: '024.1234.5678', color: 'bg-red-50 text-red-600', sub: 'Hỗ trợ 24/7' },
        { label: 'Kỹ thuật tòa nhà', phone: '024.8888.9999', color: 'bg-blue-50 text-blue-600', sub: 'Báo cáo sự cố' },
        { label: 'Lễ tân Tòa A', phone: '024.3333.4444', color: 'bg-emerald-50 text-emerald-600', sub: 'Thủ tục cư dân' },
    ];

    const handbooks = [
        { title: 'Thủ tục Cư dân', desc: 'Đăng ký tạm trú, cấp thẻ cư dân, đăng ký chuyển đồ.', icon: FileText, link: '#' },
        { title: 'Biểu phí & Dịch vụ', desc: 'Phí quản lý, phí gửi xe, biểu giá điện nước.', icon: Building2, link: '#' },
        { title: 'Nội quy Skyline', desc: 'Quy định nuôi thú cưng, thi công nội thất, an ninh.', icon: ShieldCheck, link: '#' },
        { title: 'Liên hệ khẩn cấp', desc: 'Danh sách hotline quan trọng cho mọi tình huống.', icon: PhoneCall, link: '#' },
    ];

    return (
        <PublicLayout>
            {/* Hero Section */}
            <section className="relative pt-20 pb-20 px-4 overflow-hidden bg-bg-brand">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-8 border border-primary/20"
                    >
                        Chào mừng Cư dân Skyline Residences
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-8 max-w-4xl leading-tight"
                    >
                        Tiện ích đỉnh cao, <br />
                        <span className="text-cta italic">Cuộc sống trọn vẹn</span>
                    </motion.h1>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="w-full max-w-2xl relative mb-12 shadow-brand-xl rounded-2xl overflow-hidden"
                    >
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm thủ tục, lịch bảo trì hoặc thông báo..."
                            className="w-full pl-14 pr-32 py-5 text-lg font-medium outline-none focus:ring-4 ring-primary/10 border-none bg-white"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary/90 transition-colors hidden sm:block">
                            Tìm kiếm
                        </button>
                    </motion.div>

                    {/* Quick Facility Status */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
                    >
                        {facilityStatus.map((item, i) => (
                            <div key={i} className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/50 flex flex-col items-center shadow-brand-sm">
                                <item.icon size={20} className="text-slate-400 mb-2" />
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter mb-1">{item.name}</span>
                                <span className={`text-sm font-bold ${item.color}`}>{item.status}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Decor */}
                <div className="absolute top-0 right-0 h-96 w-96 bg-primary/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
                <div className="absolute bottom-0 left-0 h-64 w-64 bg-cta/10 blur-[80px] -ml-20 -mb-20 rounded-full"></div>
            </section>

            {/* Support Cards */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-6">
                        {emergencyHotlines.map((hotline, i) => (
                            <motion.div
                                whileHover={{ y: -5 }}
                                key={i}
                                className={`p-8 rounded-[2rem] ${hotline.color} border border-transparent hover:border-current/10 transition-all flex flex-col items-center text-center`}
                            >
                                <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center mb-4 shadow-sm">
                                    <PhoneCall size={28} />
                                </div>
                                <h4 className="font-bold text-lg mb-1">{hotline.label}</h4>
                                <p className="text-xs uppercase font-bold tracking-widest opacity-60 mb-4">{hotline.sub}</p>
                                <a href={`tel:${hotline.phone}`} className="text-2xl font-black">{hotline.phone}</a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BẢNG TIN QUAN TRỌNG */}
            <section className="py-24 bg-primary/5">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-brand-md">
                                <Megaphone />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold">Bảng Tin Quan Trọng</h2>
                                <p className="text-slate-500">Thông tin khẩn cấp từ Ban quản lý khu đô thị</p>
                            </div>
                        </div>
                        <AlertTriangle className="h-12 w-12 text-cta opacity-20 hidden sm:block" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Bảo trì Thang máy Tòa B', time: '14:00 - 17:00 | 10/02', type: 'Kỹ thuật' },
                            { title: 'Phun thuốc diệt côn trùng', time: 'Toàn khu | 12/02', type: 'Vệ sinh' },
                            { title: 'Tạm ngưng cấp nước Tòa A', time: '22:00 - 04:00 | Đã xong', type: 'Khẩn cấp' },
                        ].map((alert, i) => (
                            <div key={i} className="card-brand hover:scale-[1.02] transition-transform">
                                <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase mb-4 ${alert.type === 'Khẩn cấp' ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'
                                    }`}>
                                    {alert.type}
                                </span>
                                <h3 className="text-xl font-bold mb-3">{alert.title}</h3>
                                <div className="flex items-center gap-2 text-slate-400 text-sm">
                                    <Clock size={16} /> {alert.time}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SỔ TAY CƯ DÂN */}
            <section id="handbook" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-slate-900">Sổ tay Cư dân Skyline</h2>
                        <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">Tất cả quy trình, thủ tục và biểu phí bạn cần biết để tận hưởng cuộc sống trọn vẹn nhất.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {handbooks.map((item, i) => (
                            <Link key={i} to={item.link} className="group p-8 rounded-[2rem] border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all text-center">
                                <div className="h-16 w-16 bg-slate-50 group-hover:bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-400 group-hover:text-primary shadow-brand-sm transition-all">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                                <p className="text-sm text-slate-500 leading-6">{item.desc}</p>
                                <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    Xem ngay <ArrowRight size={14} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* COMMUNITY FEED */}
            <section className="py-24 bg-bg-brand border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8">
                            <div className="flex items-center justify-between mb-12">
                                <div className="flex items-center gap-3">
                                    <Users className="text-primary" size={28} />
                                    <h2 className="text-3xl font-bold">Góc Cộng Đồng</h2>
                                </div>
                                <Link to="/news" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                    Xem tin tức <ArrowRight size={16} />
                                </Link>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {loading ? [1, 2].map(i => (
                                    <div key={i} className="space-y-4">
                                        <Skeleton className="aspect-video rounded-3xl" />
                                        <Skeleton className="h-6 w-3/4" />
                                    </div>
                                )) : news.map((category) => {
                                    const item = category.latest_news;
                                    return (
                                        <Link key={category.id} to={`/news/${item.slug}`} className="group space-y-4">
                                            <div className="aspect-video relative rounded-3xl overflow-hidden shadow-brand-md">
                                                <ImageWithSkeleton src={item.featured_image} alt="" className="w-full h-full object-cover group-hover:scale-110" />
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold uppercase text-primary tracking-widest">{category.name}</span>
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-bold group-hover:text-primary transition-colors line-clamp-2 leading-tight">{item.title}</h3>
                                            <p className="text-slate-500 line-clamp-2">{item.excerpt}</p>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="lg:col-span-4">
                            <h2 className="text-2xl font-bold mb-10 flex items-center gap-2">
                                <Calendar className="text-cta" size={24} /> Sự Kiện
                            </h2>
                            <div className="space-y-6">
                                {loading ? [1, 2, 3].map(i => (
                                    <Skeleton key={i} className="h-24 rounded-2xl" />
                                )) : events.map(event => (
                                    <Link key={event.id} to={`/events/${event.slug}`} className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-all group">
                                        <div className="h-16 w-16 bg-cta/10 text-cta rounded-2xl flex flex-col items-center justify-center flex-shrink-0 font-bold">
                                            <span className="text-[10px] uppercase leading-none mb-1 opacity-60 font-body">{new Date(event.start_date).toLocaleString('vi-VN', { month: 'short' })}</span>
                                            <span className="text-xl leading-none">{new Date(event.start_date).getDate()}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 line-clamp-1 group-hover:text-cta transition-colors">{event.title}</h4>
                                            <div className="flex items-center gap-1 text-slate-400 text-xs mt-1 font-medium italic">
                                                <MapPin size={12} /> {event.location || 'Skyline Hub'}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                                <Link to="/events" className="btn-secondary w-full py-4 flex justify-center gap-2 font-bold mt-4">
                                    Lịch sự kiện <Calendar size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* GALLERY */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-2">Khoảnh Khắc Skyline</h2>
                            <p className="text-slate-500">Người Skyline - Cuộc sống trọn vẹn trong từng khung hình</p>
                        </div>
                        <Link to="/gallery" className="btn-primary">Khám phá bộ sưu tập</Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {loading ? [1, 2, 3].map(i => (
                            <Skeleton key={i} className="aspect-square rounded-3xl" />
                        )) : galleries.map((gal, i) => (
                            <Link
                                key={gal.id}
                                to="/gallery"
                                className={`group relative rounded-[2.5rem] overflow-hidden shadow-brand-lg ${i === 0 ? 'md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-square' : 'aspect-square'
                                    }`}
                            >
                                <ImageWithSkeleton
                                    src={gal.images?.[0]?.image_path}
                                    alt={gal.title}
                                    className="w-full h-full object-cover group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <h3 className="text-white text-2xl font-bold">{gal.title}</h3>
                                    <p className="text-white/60 text-sm mt-2">{gal.images?.length || 0} hình ảnh</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEEDBACK Form */}
            <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-20 items-center">
                    <div>
                        <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center mb-8 shadow-brand-lg">
                            <LifeBuoy size={32} />
                        </div>
                        <h2 className="text-5xl font-bold mb-8 leading-tight">Mọi góp ý, <br />Chúng tôi lắng nghe</h2>
                        <p className="text-slate-400 text-xl leading-relaxed max-w-md">
                            Ý kiến của cư dân là kim chỉ nam để chúng tôi cải thiện chất lượng dịch vụ mỗi ngày tại Skyline Residences.
                        </p>
                        <div className="mt-12 flex gap-8">
                            <div>
                                <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Văn phòng Tòa A</h4>
                                <p className="text-lg font-bold">Mở liên tục 24/7</p>
                            </div>
                            <div>
                                <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Email hỗ trợ</h4>
                                <p className="text-lg font-bold">support@skyline.vn</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 shadow-brand-2xl">
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Họ tên" className="bg-white/5 border-white/10 text-white rounded-2xl p-4 outline-none focus:ring-2 ring-primary transition-all w-full" />
                                <input type="text" placeholder="Số căn hộ" className="bg-white/5 border-white/10 text-white rounded-2xl p-4 outline-none focus:ring-2 ring-primary transition-all w-full" />
                            </div>
                            <textarea placeholder="Bạn cần hỗ trợ gì hoặc có ý kiến đóng góp nào?" rows={5} className="bg-white/5 border-white/10 text-white rounded-2xl p-4 outline-none focus:ring-2 ring-primary transition-all w-full"></textarea>
                            <button className="w-full bg-cta hover:bg-cta/90 text-white py-5 rounded-2xl text-lg font-bold shadow-brand-xl hover:shadow-cta/20 hover:-translate-y-1 transition-all">
                                Gửi ý kiến của bạn
                            </button>
                        </form>
                    </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent)] pointer-events-none"></div>
            </section>
        </PublicLayout>
    );
};

export default Home;
