import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NotFoundPage from "../NotFoundPage";
import { ProtectedRoute } from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import DashboardLayout from "@/layouts/DashboardLayout";
import MentorRouteLayout from "@/layouts/MentorRouteLayout";
import { APP_ROUTES } from "@/constants/routes";

const LandingPage = lazy(() => import("../LandingPage"));
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/pages/RegisterPage"));
const VerifyEmailPage = lazy(() => import("@/features/auth/pages/VerifyEmailPage"));
const ForgotPasswordPage = lazy(() => import("@/features/auth/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("@/features/auth/pages/ResetPasswordPage"));
const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const MentorListPage = lazy(() => import("@/features/mentor/pages/MentorListPage"));
const MySessionsPage = lazy(() => import("@/features/session/pages/MySessionsPage"));
const ProfilePage = lazy(() => import("@/features/profile/pages/ProfilePage"));
const SettingsPage = lazy(() => import("@/features/settings/pages/SettingsPage"));
const BecomeMentorPage = lazy(() => import("@/features/mentor/pages/BecomeMentorPage"));
const MentorDashboardPage = lazy(() => import("@/features/mentor/pages/MentorDashboardPage"));
const MentorDetailPage = lazy(() => import("@/features/mentor/pages/MentorDetailPage"));
const MentorSessionsPage = lazy(() => import("@/features/session/pages/MentorSessionsPage"));
const AdminReviewsPage = lazy(() => import("@/features/review/pages/AdminReviewsPage"));
const NotificationsPage = lazy(() => import("@/features/notifications/pages/NotificationsPage"));
const AdminAnalyticsPage = lazy(() => import("@/features/dashboard/pages/AdminAnalyticsPage"));
const AdminMentorApplicationsPage = lazy(() => import("@/features/admin/pages/AdminMentorApplicationsPage"));
const AdminDirectoryPage = lazy(() => import("@/features/admin/pages/AdminDirectoryPage"));

export default function AppRouter() {
    return (
        <BrowserRouter>
          <Suspense fallback={<p className="p-6 text-sm text-slate-400" role="status">Loading page…</p>}>
            <Routes>

                <Route path="/" element={<LandingPage />} />

                <Route path={APP_ROUTES.MENTORS} element={<MentorRouteLayout />}>
                    <Route index element={<MentorListPage />} />
                    <Route path=":mentorId" element={<MentorDetailPage />} />
                </Route>

                <Route element={<GuestRoute />}>
                    <Route
                        path={APP_ROUTES.LOGIN}
                        element={<LoginPage />}
                    />

                    <Route
                        path={APP_ROUTES.REGISTER}
                        element={<RegisterPage />}
                    />
                </Route>

                <Route path={APP_ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />
                <Route path={APP_ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
                <Route path={APP_ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />

                <Route element={<ProtectedRoute />}>

                    <Route element={<DashboardLayout />}>

                        <Route
                            path={APP_ROUTES.NOTIFICATIONS}
                            element={<NotificationsPage />}
                        />

                        <Route
                            path={APP_ROUTES.DASHBOARD}
                            element={<DashboardPage />}
                        />

                        <Route
                            path={APP_ROUTES.SETTINGS}
                            element={<SettingsPage />}
                        />

                        <Route
                            path={APP_ROUTES.MENTOR.BECOME}
                            element={<BecomeMentorPage />}
                        />

                        <Route
                            path={APP_ROUTES.PROFILE}
                            element={<ProfilePage />}
                        />

                        <Route
                            path={APP_ROUTES.MY_SESSIONS}
                            element={<MySessionsPage />}
                        />

                        <Route
                            path={APP_ROUTES.MENTOR.SESSIONS}
                            element={<MentorSessionsPage />}
                        />

                        <Route
                            path={APP_ROUTES.ADMIN.REVIEWS}
                            element={<AdminReviewsPage />}
                        />

                        <Route
                            path={APP_ROUTES.ADMIN.ANALYTICS}
                            element={<AdminAnalyticsPage />}
                        />

                        <Route
                            path={APP_ROUTES.ADMIN.MENTORS}
                            element={<AdminMentorApplicationsPage />}
                        />

                        <Route
                            path={APP_ROUTES.ADMIN.USERS}
                            element={<AdminDirectoryPage key="users" initialView="users" />}
                        />

                        <Route
                            path={APP_ROUTES.ADMIN.SESSIONS}
                            element={<AdminDirectoryPage key="sessions" initialView="sessions" />}
                        />

                    </Route>

                    <Route
                        path={APP_ROUTES.MENTOR.DASHBOARD}
                        element={<MentorDashboardPage />}
                    />


                </Route>

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Routes>
          </Suspense>
        </BrowserRouter>
    );
}
