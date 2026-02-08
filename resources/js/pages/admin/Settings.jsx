import React, { useEffect, useState } from 'react';
import { Save, Key, Shield, Info, Loader2, CheckCircle } from 'lucide-react';
import api from '../../api/client';
import { useSettings } from '../../context/SettingsContext';

const Settings = () => {
    const { refreshSettings } = useSettings();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('general');
    const [message, setMessage] = useState(null);

    const [generalSettings, setGeneralSettings] = useState({
        site_name: 'Masteri West Heights Residence',
        hotline: '1900 1234',
        email: 'contact@Masteri West Heights.com',
        address: '123 Sky Tower, District 1, HCM City'
    });

    const [passwordData, setPasswordData] = useState({
        current_password: '',
        new_password: '',
        new_password_confirmation: ''
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await api.get('/v1/settings');
            if (Object.keys(response.data.settings).length > 0) {
                setGeneralSettings(prev => ({ ...prev, ...response.data.settings }));
            }
        } catch (error) {
            console.error('Failed to fetch settings');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveGeneral = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.put('/v1/settings', { settings: generalSettings });
            await refreshSettings();
            setMessage({ type: 'success', text: 'Đã lưu cài đặt hệ thống!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Lưu thất bại, vui lòng thử lại.' });
        } finally {
            setSubmitting(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordData.new_password !== passwordData.new_password_confirmation) {
            alert('Mật khẩu xác nhận không khớp');
            return;
        }
        setSubmitting(true);
        try {
            await api.post('/v1/settings/change-password', passwordData);
            setMessage({ type: 'success', text: 'Đổi mật khẩu thành công!' });
            setPasswordData({ current_password: '', new_password: '', new_password_confirmation: '' });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Đổi mật khẩu thất bại.' });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return (
        <div className="min-h-[400px] flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Cài đặt hệ thống</h1>
                <p className="text-slate-500">Quản lý các cấu hình chung và bảo mật tài khoản</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit mb-8">
                <button
                    onClick={() => setActiveTab('general')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'general' ? 'bg-white text-primary shadow-brand-sm' : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <Info size={16} /> Thông tin chung
                </button>
                <button
                    onClick={() => setActiveTab('security')}
                    className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'security' ? 'bg-white text-primary shadow-brand-sm' : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    <Shield size={16} /> Bảo mật
                </button>
            </div>

            {message && (
                <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                    <CheckCircle size={20} />
                    <span className="font-medium">{message.text}</span>
                </div>
            )}

            <div className="bg-white rounded-[2.5rem] shadow-brand-md border border-slate-100 overflow-hidden">
                {activeTab === 'general' ? (
                    <form onSubmit={handleSaveGeneral} className="p-8 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Tên dự án / Toà nhà</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                    value={generalSettings.site_name}
                                    onChange={e => setGeneralSettings({ ...generalSettings, site_name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Hotline hỗ trợ</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                    value={generalSettings.hotline}
                                    onChange={e => setGeneralSettings({ ...generalSettings, hotline: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Email liên hệ</label>
                            <input
                                type="email"
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                value={generalSettings.email}
                                onChange={e => setGeneralSettings({ ...generalSettings, email: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Địa chỉ văn phòng quản lý</label>
                            <textarea
                                rows={2}
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                value={generalSettings.address}
                                onChange={e => setGeneralSettings({ ...generalSettings, address: e.target.value })}
                            />
                        </div>

                        <div className="pt-4 border-t border-slate-50">
                            <button
                                disabled={submitting}
                                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-brand-lg hover:bg-primary/90 transition-all flex items-center gap-2"
                            >
                                {submitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                Lưu thay đổi
                            </button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleChangePassword} className="p-8 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Mật khẩu hiện tại</label>
                            <div className="relative">
                                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    required
                                    type="password"
                                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                    value={passwordData.current_password}
                                    onChange={e => setPasswordData({ ...passwordData, current_password: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Mật khẩu mới</label>
                                <input
                                    required
                                    type="password"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                    value={passwordData.new_password}
                                    onChange={e => setPasswordData({ ...passwordData, new_password: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Xác nhận mật khẩu mới</label>
                                <input
                                    required
                                    type="password"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 ring-primary outline-none transition-all"
                                    value={passwordData.new_password_confirmation}
                                    onChange={e => setPasswordData({ ...passwordData, new_password_confirmation: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-50">
                            <button
                                disabled={submitting}
                                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-brand-lg hover:bg-slate-800 transition-all flex items-center gap-2"
                            >
                                {submitting ? <Loader2 className="animate-spin" size={20} /> : <Shield size={20} />}
                                Cập nhật mật khẩu
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Settings;
