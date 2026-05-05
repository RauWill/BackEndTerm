import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/shared/ProtectedRoute';

import LandingPage from './features/auth/pages/LandingPage';
import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';

import ParentLayout from './components/layout/ParentLayout';
import ParentDashboard from './features/parent/pages/ParentDashboard';
import ChildProgressPage from './features/parent/pages/ChildProgressPage';
import NotificationsPage from './features/parent/pages/NotificationsPage';
import AccountSettingsPage from './features/parent/pages/AccountSettingsPage';

import ChildSelectorPage from './features/child/pages/ChildSelectorPage';
import CurriculumMapPage from './features/child/pages/CurriculumMapPage';
import LessonPage from './features/child/pages/LessonPage';
import ResultsPage from './features/child/pages/ResultsPage';
import BadgesPage from './features/child/pages/BadgesPage';
import LeaderboardPage from './features/child/pages/LeaderboardPage';

import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './features/admin/pages/AdminDashboard';
import CurriculumManager from './features/admin/pages/CurriculumManager';
import UserManager from './features/admin/pages/UserManager';
import ActivityLog from './features/admin/pages/ActivityLog';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Parent — protected */}
            <Route
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <ParentLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<ParentDashboard />} />
              <Route path="/child-progress/:id" element={<ChildProgressPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/settings" element={<AccountSettingsPage />} />
            </Route>

            {/* Child learning — protected as parent */}
            <Route
              path="/select-child"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <ChildSelectorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:childId"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <CurriculumMapPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:childId/lesson/:lessonId"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <LessonPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:childId/results"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <ResultsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:childId/badges"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <BadgesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learn/:childId/leaderboard"
              element={
                <ProtectedRoute requiredRole="PARENT">
                  <LeaderboardPage />
                </ProtectedRoute>
              }
            />

            {/* Admin — protected */}
            <Route
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/curriculum" element={<CurriculumManager />} />
              <Route path="/admin/users" element={<UserManager />} />
              <Route path="/admin/logs" element={<ActivityLog />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
