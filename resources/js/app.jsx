import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';

// Pages
import Home from './components/Home';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import NewsList from './pages/admin/news/NewsList';
import CreateNews from './pages/admin/news/CreateNews';
import EventList from './pages/admin/events/EventList';
import CreateEvent from './pages/admin/events/CreateEvent';
import GalleryList from './pages/admin/gallery/GalleryList';
import CreateGallery from './pages/admin/gallery/CreateGallery';
import AnnouncementList from './pages/admin/portal/AnnouncementList';
import FacilityList from './pages/admin/portal/FacilityList';
import HandbookList from './pages/admin/portal/HandbookList';
import FeedbackList from './pages/admin/portal/FeedbackList';
import Settings from './pages/admin/Settings';

// Public Pages
import PublicNewsList from './pages/public/NewsList';
import PublicNewsDetail from './pages/public/NewsDetail';
import PublicEventList from './pages/public/EventList';
import PublicEventDetail from './pages/public/EventDetail';
import PublicGalleryList from './pages/public/GalleryList';
import PublicGalleryDetail from './pages/public/GalleryDetail';

// Layouts
import AdminLayout from './layouts/AdminLayout';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
    );

    if (!user) return <Navigate to="/login" replace />;

    return children;
};

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <SettingsProvider>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home />} />
                        <Route path="/news" element={<PublicNewsList />} />
                        <Route path="/news/:slug" element={<PublicNewsDetail />} />
                        <Route path="/events" element={<PublicEventList />} />
                        <Route path="/events/:slug" element={<PublicEventDetail />} />
                        <Route path="/gallery" element={<PublicGalleryList />} />
                        <Route path="/gallery/:id" element={<PublicGalleryDetail />} />
                        <Route path="/login" element={<Login />} />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <Dashboard />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/news" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <NewsList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/news/create" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateNews />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/news/:id/edit" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateNews />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/events" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <EventList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/events/create" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateEvent />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/events/:id/edit" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateEvent />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/gallery" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <GalleryList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/gallery/create" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateGallery />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/gallery/:id/edit" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <CreateGallery />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/announcements" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AnnouncementList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/facilities" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <FacilityList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/handbooks" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <HandbookList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/feedback" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <FeedbackList />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        <Route path="/admin/settings" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <Settings />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />

                        {/* Catch all */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </SettingsProvider>
            </AuthProvider>
        </BrowserRouter>
    );
};

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
