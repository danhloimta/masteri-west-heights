import React, { useEffect, useState } from 'react';
import {
    Megaphone,
    Newspaper,
    Calendar,
    ChevronRight,
    ChevronLeft,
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
    Loader2,
    Mail,
    Bell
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

    // Carousel state
    const [carouselImages, setCarouselImages] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Community slider state (Góc Cộng Đồng)
    const [communitySlide, setCommunitySlide] = useState(0);

    useEffect(() => {
        fetchData();
    }, []);

    // Carousel navigation functions
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Auto-play effect
    useEffect(() => {
        if (carouselImages.length === 0 || isPaused) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
        }, 4000); // Change slide every 4 seconds

        return () => clearInterval(interval);
    }, [carouselImages.length, isPaused]);

    // Fisher-Yates shuffle algorithm
    const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    // Process galleries: get 5 random images per album, flatten, and shuffle
    const processGalleryImages = (galleries) => {
        const processedImages = [];

        galleries.forEach((gallery) => {
            if (!gallery.images || gallery.images.length === 0) return;

            // Get up to 5 random images from this gallery
            const images = [...gallery.images];
            const shuffled = shuffleArray(images);
            const selectedImages = shuffled.slice(0, Math.min(5, images.length));

            // Add each image with album metadata
            selectedImages.forEach((image) => {
                processedImages.push({
                    ...image,
                    albumTitle: gallery.title,
                    albumDescription: gallery.description || '',
                    albumId: gallery.id
                });
            });
        });

        // Shuffle all images together
        return shuffleArray(processedImages);
    };

    const communityTotal = Math.min((news || []).length, 10);

    const nextCommunitySlide = () => {
        if (!communityTotal) return;
        setCommunitySlide((prev) => (prev + 1) % communityTotal);
    };

    const prevCommunitySlide = () => {
        if (!communityTotal) return;
        setCommunitySlide((prev) => (prev - 1 + communityTotal) % communityTotal);
    };

    const fetchData = async () => {
        try {
            const [newsRes, eventsRes, galleriesRes, portalRes] = await Promise.all([
                api.get('/v1/news', { params: { per_page: 10 } }),
                api.get('/v1/events', { params: { per_page: 3 } }),
                api.get('/v1/galleries', { params: { per_page: 20 } }),
                api.get('/v1/portal')
            ]);

            const newsItems = newsRes.data.data || [];
            setNews(newsItems);
            setEvents(eventsRes.data.data || []);

            const galleriesData = galleriesRes.data.data || [];
            setGalleries(galleriesData);

            // Process gallery images for carousel
            const processed = processGalleryImages(galleriesData);
            setCarouselImages(processed);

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
            {/* HERO SECTION */}
            <section
                className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-32 min-h-[80vh] md:min-h-[90vh] flex flex-col justify-center"
                style={{
                    backgroundImage: 'url(/images/1.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}
            >
                {/* Background Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/5 md:bg-black/5 dark:bg-black/5"></div>

                {/* Background Decorations */}
                <div className="absolute top-0 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary/5 rounded-full blur-[80px] md:blur-[120px] -translate-y-1/2 animate-float"></div>
                <div className="absolute bottom-0 right-1/4 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-secondary/10 rounded-full blur-[60px] md:blur-[100px] translate-y-1/2 animate-float-delayed"></div>
                <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-primary/5 rounded-full blur-[100px] md:blur-[150px] -translate-x-1/2 -translate-y-1/2 animate-pulse opacity-50"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
                    <div className="grid lg:grid-cols-12 gap-12 items-start">
                        {/* LEFT: MAIN HERO CONTENT */}
                        <div className="lg:col-span-6 space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/90 dark:bg-slate-900/90 text-primary rounded-2xl mb-6 md:mb-8 border border-primary/20 shadow-brand-md backdrop-blur-md">
                                    <Building2 size={16} className="md:w-[18px] md:h-[18px] text-primary" />
                                    <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.25em] text-gradient-animated">
                                        Resident Portal
                                    </span>
                                </div>

                                <p className="text-base md:text-xl text-slate-700 dark:text-slate-200 font-semibold mb-6 md:mb-8 max-w-2xl leading-relaxed drop-shadow-sm">
                                    Bảng tin điện tử dành riêng cho cư dân tinh hoa. <br className="hidden md:block" />
                                    Nơi cập nhật thông tin nhanh nhất và kết nối cộng đồng văn minh.
                                </p>
                            </motion.div>

                            {/* Quick Bulletin Board */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                                className="relative z-10 space-y-4"
                            >
                                <h3 className="text-lg font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                    <Megaphone size={18} className="animate-pulse" /> Thông báo mới nhất
                                </h3>
                                <div className="grid gap-3">
                                    {loading ? [1, 2].map(i => <Skeleton key={i} className="h-20 w-full rounded-2xl dark:bg-slate-800" />) :
                                        (portalData?.announcements?.length > 0 ? portalData.announcements : [{ id: 1, title: 'Hệ thống đang cập nhật bản tin mới nhất...', created_at: new Date() }]).map((ann, i) => (
                                            <Link key={ann.id} to={ann.slug ? `/news/${ann.slug}` : '#'} className="group flex items-center justify-between p-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-brand-xl hover:-translate-y-1 transition-all duration-300">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                                        <Bell size={18} />
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200 line-clamp-1">{ann.title}</span>
                                                </div>
                                                <ChevronRight size={16} className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                            </Link>
                                        ))
                                    }
                                </div>
                                <Link to="/news" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:gap-3 transition-all ml-1 mt-2">
                                    Xem tất cả bảng tin <ArrowRight size={14} />
                                </Link>
                            </motion.div>

                            {/* Hotline Shortcuts */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                            >
                                {loading ? [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-28 rounded-3xl dark:bg-slate-800" />) :
                                    (portalData?.emergency_contacts || []).slice(0, 4).map((hotline, i) => (
                                        <a
                                            key={i}
                                            href={`tel:${hotline.phone}`}
                                            className="bg-white/95 dark:bg-slate-900/95 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-brand-xl hover:-translate-y-1 transition-all group flex flex-col items-center text-center backdrop-blur-md"
                                        >
                                            <div className="h-8 w-8 md:h-10 md:w-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:text-primary group-hover:bg-primary/5 mb-2 md:mb-3 transition-all">
                                                <PhoneCall size={18} className="md:w-5 md:h-5" />
                                            </div>
                                            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-tighter text-slate-400 dark:text-slate-500 block mb-0.5 md:mb-1">{hotline.label}</span>
                                            <span className="text-xs md:text-sm font-bold text-slate-800 dark:text-slate-200">{hotline.phone}</span>
                                        </a>
                                    ))}
                            </motion.div>
                        </div>

                        {/* RIGHT: GALLERY CAROUSEL */}
                        <div className="lg:col-span-6 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden">
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                className="relative h-[500px] md:h-[600px] lg:h-[700px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-brand-2xl"
                                onMouseEnter={() => setIsPaused(true)}
                                onMouseLeave={() => setIsPaused(false)}
                            >
                                {loading ? (
                                    <Skeleton className="w-full h-full rounded-[2.5rem] dark:bg-slate-800" />
                                ) : carouselImages.length > 0 ? (
                                    <>
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={currentSlide}
                                                initial={{ opacity: 0, scale: 1.02 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.98 }}
                                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                                className="absolute inset-0"
                                            >
                                                <ImageWithSkeleton
                                                    src={carouselImages[currentSlide]?.image_path}
                                                    alt={carouselImages[currentSlide]?.albumTitle || 'Gallery Image'}
                                                    containerClassName="h-full w-full"
                                                    className="h-full w-full object-cover object-center"
                                                />
                                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent"></div>
                                                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 md:p-6 rounded-2xl">
                                                        <h3 className="text-lg md:text-xl font-bold mb-2 line-clamp-2">
                                                            {carouselImages[currentSlide]?.albumTitle}
                                                        </h3>
                                                        {carouselImages[currentSlide]?.albumDescription && (
                                                            <p className="text-sm md:text-base text-white/90 line-clamp-2 leading-relaxed">
                                                                {carouselImages[currentSlide]?.albumDescription}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>

                                        {/* Navigation Arrows */}
                                        {carouselImages.length > 1 && (
                                            <>
                                                <button
                                                    onClick={prevSlide}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/30"
                                                    aria-label="Previous slide"
                                                >
                                                    <ChevronLeft size={20} className="md:w-6 md:h-6" />
                                                </button>
                                                <button
                                                    onClick={nextSlide}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-12 md:w-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/30"
                                                    aria-label="Next slide"
                                                >
                                                    <ChevronRight size={20} className="md:w-6 md:h-6" />
                                                </button>
                                            </>
                                        )}

                                        {/* Dot Indicators */}
                                        {carouselImages.length > 1 && (
                                            <div className="absolute bottom-24 md:bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                                                {carouselImages.map((_, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => goToSlide(index)}
                                                        className={`h-2 w-2 rounded-full transition-all ${
                                                            index === currentSlide
                                                                ? 'bg-white w-8 shadow-lg'
                                                                : 'bg-white/40 hover:bg-white/60'
                                                        }`}
                                                        aria-label={`Go to slide ${index + 1}`}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="w-full h-full bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-white/60">
                                        <div className="text-center">
                                            <ImageIcon size={48} className="mx-auto mb-4 opacity-50" />
                                            <p className="text-sm">Chưa có hình ảnh</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* COMMUNITY CORNER */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                id="community"
                className="py-10 md:py-16 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800 scroll-mt-32"
            >
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3"
                        >
                            <div className="h-10 w-10 md:h-12 md:w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                <Users size={24} className="md:w-[28px] md:h-[28px]" />
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-slate-100">Góc <span className="text-gradient">Cộng Đồng</span></h2>
                                <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">Nơi hơi thở nhịp sống tại <span className="text-primary font-bold">Masteri West Heights</span></p>
                            </div>
                        </motion.div>
                        <Link to="/news" className="btn-secondary flex items-center justify-center gap-2 group w-full md:w-auto">
                            Xem tất cả <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="relative">
                        {loading ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="space-y-4">
                                        <Skeleton className="aspect-video rounded-3xl dark:bg-slate-800" />
                                        <Skeleton className="h-6 w-3/4 dark:bg-slate-800" />
                                    </div>
                                ))}
                            </div>
                        ) : communityTotal > 0 ? (
                            <>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={(news || [])[communitySlide]?.id ?? communitySlide}
                                        initial={{ opacity: 0, x: 40 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -40 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                    >
                                        {(() => {
                                            const items = (news || []).slice(0, 10);
                                            const item = items[communitySlide];
                                            if (!item) return null;
                                            return (
                                                <Link
                                                    to={`/news/${item.slug}`}
                                                    className="group bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-brand-md hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500 border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-0 md:gap-6"
                                                >
                                                    <div className="md:w-1/2 aspect-video md:aspect-auto relative overflow-hidden">
                                                        <ImageWithSkeleton
                                                            src={item.featured_image}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                        />
                                                        {item.category?.name && (
                                                            <div className="absolute top-4 left-4">
                                                                <span className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase text-primary tracking-widest border border-primary/10 dark:border-primary/20">
                                                                    {item.category.name}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 p-8 pb-10 flex flex-col justify-center">
                                                        <h3 className="text-xl md:text-2xl font-bold dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-2 leading-tight mb-3">
                                                            {item.title}
                                                        </h3>
                                                        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base line-clamp-3 leading-relaxed">
                                                            {item.excerpt}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })()}
                                    </motion.div>
                                </AnimatePresence>

                                {communityTotal > 1 && (
                                    <>
                                        <button
                                            onClick={prevCommunitySlide}
                                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 h-10 w-10 md:h-12 md:w-12 bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 shadow-md transition-all"
                                            aria-label="Previous community slide"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            onClick={nextCommunitySlide}
                                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 h-10 w-10 md:h-12 md:w-12 bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 shadow-md transition-all"
                                            aria-label="Next community slide"
                                        >
                                            <ChevronRight size={20} />
                                        </button>

                                        <div className="mt-6 flex justify-center gap-2">
                                            {Array.from({ length: communityTotal }).map((_, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setCommunitySlide(index)}
                                                    className={`h-2 w-2 rounded-full transition-all ${
                                                        index === communitySlide
                                                            ? 'bg-primary w-6'
                                                            : 'bg-slate-300 dark:bg-slate-600 hover:bg-primary/70'
                                                    }`}
                                                    aria-label={`Go to community slide ${index + 1}`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </>
                        ) : (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Hiện chưa có bài viết cộng đồng nào.
                            </p>
                        )}
                    </div>
                </div>
            </motion.section>

            {/* UPCOMING EVENTS */}
            {!loading && events.length > 0 && (
                <motion.section
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="py-10 md:py-16 bg-slate-50 dark:bg-[#020617]"
                >
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3"
                            >
                                <div className="h-10 w-10 md:h-12 md:w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <Calendar size={24} className="md:w-[28px] md:h-[28px]" />
                                </div>
                                <div>
                                    <h2 className="text-2xl md:text-4xl font-bold dark:text-slate-100">Sự Kiện</h2>
                                    <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">Đừng bỏ lỡ những hoạt động cộng đồng thú vị</p>
                                </div>
                            </motion.div>
                            <Link to="/events" className="btn-secondary flex items-center justify-center gap-2 group w-full md:w-auto">
                                Lịch sự kiện <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {events.map((event, idx) => {
                                const eventDate = new Date(event.start_date);
                                const today = new Date();
                                // So sánh theo ngày (bỏ phần giờ)
                                const eventDay = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());
                                const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                                const isPast = eventDay < todayDay;
                                const statusLabel = isPast ? 'Đã qua' : 'Sắp tới';
                                const statusColor = isPast ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300';

                                return (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link to={`/events/${event.slug}`} className="group bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 shadow-brand-md hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500 block h-full">
                                        <div className="flex gap-6 items-start">
                                            <div className="h-20 w-16 bg-gradient-to-br from-[#2563eb] to-[#06b6d4] text-white rounded-2xl flex flex-col items-center justify-center font-bold shadow-brand-lg group-hover:scale-110 transition-transform">
                                                <span className="text-[10px] uppercase tracking-widest opacity-80 mb-1">{new Date(event.start_date).toLocaleString('vi-VN', { month: 'short' })}</span>
                                                <span className="text-2xl leading-none">{new Date(event.start_date).getDate()}</span>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                                                    <MapPin size={12} className="text-primary" /> {event.location || 'Masteri West Heights Hub'}
                                                </div>
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${statusColor}`}>
                                                        {statusLabel}
                                                    </span>
                                                </div>
                                                <h4 className="text-xl font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                                                    {event.title}
                                                </h4>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            )})}
                        </div>
                    </div>
                </motion.section>
            )}

            {/* GALLERY */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="py-10 md:py-16 relative"
            >
                {/* Background Decoration */}
                <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] translate-x-1/3 animate-float-delayed"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl md:text-4xl font-black mb-2 dark:text-slate-100">Khoảnh Khắc <span className="text-gradient">{portalData?.settings?.site_name}</span></h2>
                            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400">Cuộc sống trọn vẹn trong từng khung hình</p>
                        </motion.div>
                        <Link to="/gallery" className="btn-primary w-full md:w-auto text-center block">Khám phá bộ sưu tập</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? [1, 2, 3].map(i => (
                            <div key={i} className="space-y-4">
                                <Skeleton className="w-full h-64 rounded-3xl dark:bg-slate-800" />
                                <Skeleton className="h-6 w-3/4 rounded-lg dark:bg-slate-800" />
                            </div>
                        )) : galleries.map((gal, idx) => (
                            <motion.div
                                key={gal.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link
                                    to={`/gallery/${gal.id}`}
                                    className="group flex flex-col bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-brand-md hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden h-full"
                                >
                                    <div className="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-800">
                                        <ImageWithSkeleton
                                            src={gal.images?.[0]?.image_path}
                                            alt={gal.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                        <div className="absolute top-4 right-4 z-10">
                                            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm border border-white/50 dark:border-slate-700 flex items-center gap-1.5">
                                                <ImageIcon size={12} /> {gal.images?.length || 0}
                                            </div>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3">
                                            <Calendar size={12} className="text-primary" />
                                            {new Date(gal.created_at).toLocaleDateString('vi-VN')}
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-primary transition-colors leading-tight">
                                            {gal.title}
                                        </h3>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                            {gal.description || 'Kỷ niệm đáng nhớ cùng cộng đồng Masteri West Heights.'}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* HANDBOOK */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                id="handbook"
                className="py-10 md:py-16 bg-white dark:bg-slate-950 scroll-mt-32"
            >
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                                <FileText size={12} /> Tra cứu nhanh
                            </div>
                            <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-900 dark:text-slate-100 mb-2 md:mb-4">Sổ tay <span className="text-gradient">cư dân số</span></h2>
                            <p className="text-sm md:text-lg text-slate-500 dark:text-slate-400">Mọi quy trình, biểu phí và thông tin pháp lý thu nhỏ trong tầm tay bạn.</p>
                        </div>
                        <Link to="/handbook" className="btn-secondary whitespace-nowrap w-full md:w-auto text-center block">Xem tất cả tài liệu</Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {loading ? [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-72 rounded-[2.5rem] dark:bg-slate-800" />) :
                            (portalData?.handbooks || []).map((item, i) => {
                                const Icon = iconMap[item.icon] || FileText;
                                const colors = [
                                    'bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
                                    'bg-cyan-50 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400',
                                    'bg-amber-50 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
                                    'bg-rose-50 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400'
                                ];
                                const colorClass = colors[i % colors.length];

                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        {item.external_link && (item.external_link.startsWith('http') || item.external_link.startsWith('www')) ? (
                                            <a
                                                href={item.external_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group p-8 rounded-[2.5rem] bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 shadow-brand-sm hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500 backdrop-blur-sm block h-full text-center"
                                            >
                                                <div className={`h-16 w-16 ${colorClass} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                                                    <Icon size={32} />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 line-clamp-3">{item.description}</p>
                                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                                                    Chi tiết <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </a>
                                        ) : (
                                            <Link
                                                to={item.external_link || '#'}
                                                className="group p-8 rounded-[2.5rem] bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 shadow-brand-sm hover:shadow-brand-xl hover:-translate-y-2 transition-all duration-500 backdrop-blur-sm block h-full text-center"
                                            >
                                                <div className={`h-16 w-16 ${colorClass} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                                                    <Icon size={32} />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 line-clamp-3">{item.description}</p>
                                                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                                                    Chi tiết <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </Link>
                                        )}
                                    </motion.div>
                                );
                            })}
                    </div>
                </div>
            </motion.section>

            {/* FEEDBACK SECTION */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                id="contact"
                className="py-10 md:py-16 bg-slate-50 dark:bg-[#020617] scroll-mt-32"
            >
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 md:p-16 shadow-brand-2xl border border-slate-100 dark:border-slate-800 grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
                                <LifeBuoy size={32} />
                            </div>
                            <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-slate-100 mb-4 md:mb-6 drop-shadow-sm">Chúng tôi luôn lắng nghe cư dân</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                                Phản hồi của bạn giúp chúng tôi cải thiện chất lượng dịch vụ và không gian sống tại <span className="text-primary font-bold">{portalData?.settings?.site_name || 'Masteri West Heights'}</span>.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                                    <div className="h-10 w-10 bg-white dark:bg-slate-700 rounded-xl shadow-sm flex items-center justify-center text-primary">
                                        <PhoneCall size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Hotline CSKH: 083 479 8159</span>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                                    <div className="h-10 w-10 bg-white dark:bg-slate-700 rounded-xl shadow-sm flex items-center justify-center text-primary">
                                        <Mail size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm"> BQL: MasteriWestHeights-MO@Masteriseproperty.com</span>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                                    <div className="h-10 w-10 bg-white dark:bg-slate-700 rounded-xl shadow-sm flex items-center justify-center text-primary">
                                        <Mail size={20} />
                                    </div>
                                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm"> BQT: banquantri.mwh@gmail.com</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 dark:bg-slate-950 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800"
                        >
                            <form onSubmit={handleFeedbackSubmit} className="space-y-4 md:space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1">Họ tên</label>
                                        <input
                                            required
                                            type="text"
                                            value={feedbackForm.name}
                                            onChange={e => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                                            className="w-full p-3 md:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 ring-primary outline-none transition-all dark:text-slate-100"
                                            placeholder="Tên của bạn"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1">Số căn hộ</label>
                                        <input
                                            required
                                            type="text"
                                            value={feedbackForm.apartment_number}
                                            onChange={e => setFeedbackForm({ ...feedbackForm, apartment_number: e.target.value })}
                                            className="w-full p-3 md:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 ring-primary outline-none transition-all dark:text-slate-100"
                                            placeholder="VD: A1-2005"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1">Nội dung góp ý</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={feedbackForm.content}
                                        onChange={e => setFeedbackForm({ ...feedbackForm, content: e.target.value })}
                                        className="w-full p-3 md:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 ring-primary outline-none transition-all resize-none dark:text-slate-100 placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                        placeholder="Bạn muốn phản ánh điều gì?..."
                                    />
                                </div>
                                <button
                                    disabled={submitting}
                                    className="w-full bg-linear-to-br from-[#2563eb] to-[#06b6d4] text-white py-4 md:py-5 rounded-2xl text-base md:text-lg font-bold shadow-brand-lg hover:opacity-90 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 border-none cursor-pointer"
                                >
                                    {submitting ? <Loader2 className="animate-spin" /> : 'Gửi phản hồi ngay'}
                                </button>
                                <AnimatePresence>
                                    {feedbackMessage && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className={`p-4 rounded-2xl text-center font-bold text-sm ${feedbackMessage.type === 'success' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
                                                }`}
                                        >
                                            {feedbackMessage.text}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </motion.section>
        </PublicLayout>
    );
};

export default Home;
