import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth.guard';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      // Public
      { path: '', pathMatch: 'full', loadComponent: () => import('./pages/public/home.page').then((m) => m.HomePage) },
      { path: 'offers/:id', loadComponent: () => import('./pages/public/offer-detail.page').then((m) => m.OfferDetailPage) },
      { path: 'login', canActivate: [guestGuard], loadComponent: () => import('./pages/public/login.page').then((m) => m.LoginPage) },
      { path: 'register', canActivate: [guestGuard], loadComponent: () => import('./pages/public/register.page').then((m) => m.RegisterPage) },
      { path: 'status', loadComponent: () => import('./pages/public/status.page').then((m) => m.StatusPage) },

      // Tous les utilisateurs connectés
      {
        path: '',
        canActivate: [authGuard],
        children: [
  { path: 'notifications', loadComponent: () => import('./pages/shared/notifications.page').then((m) => m.NotificationsPage) },
        ],
      },

      // Student
      {
        path: 'student',
        canActivate: [authGuard],
        data: { roles: ['STUDENT'] },
        children: [
        { path: 'profile', loadComponent: () => import('./pages/student/student-profile.page').then((m) => m.StudentProfilePage) },
        { path: 'cvs', loadComponent: () => import('./pages/student/my-cvs.page').then((m) => m.MyCvsPage) },
        { path: 'applications', loadComponent: () => import('./pages/student/my-applications.page').then((m) => m.MyApplicationsPage) },
        { path: 'favorites', loadComponent: () => import('./pages/student/favorites.page').then((m) => m.FavoritesPage) },
        { path: 'recommended', loadComponent: () => import('./pages/student/recommended-offers.page').then((m) => m.RecommendedOffersPage) },
        { path: 'interviews', loadComponent: () => import('./pages/student/student-interviews.page').then((m) => m.StudentInterviewsPage) },
        { path: 'dashboard', loadComponent: () => import('./pages/student/student-dashboard.page').then((m) => m.StudentDashboardPage) },
        ],
      },

      // Company
      {
        path: 'company',
        canActivate: [authGuard],
        data: { roles: ['COMPANY'] },
        children: [
        { path: 'profile', loadComponent: () => import('./pages/company/company-profile.page').then((m) => m.CompanyProfilePage) },
        { path: 'offers', loadComponent: () => import('./pages/company/my-offers.page').then((m) => m.MyOffersPage) },
        { path: 'offers/new', loadComponent: () => import('./pages/company/offer-form.page').then((m) => m.OfferFormPage) },
        { path: 'offers/:id/edit', loadComponent: () => import('./pages/company/offer-form.page').then((m) => m.OfferFormPage) },
        { path: 'offers/:id/applications', loadComponent: () => import('./pages/company/offer-applications-board.page').then((m) => m.OfferApplicationsBoardPage) },
        { path: 'interviews', loadComponent: () => import('./pages/company/company-interviews.page').then((m) => m.CompanyInterviewsPage) },
        { path: 'dashboard', loadComponent: () => import('./pages/company/company-dashboard.page').then((m) => m.CompanyDashboardPage) },
        ],
      },

      // Admin
      {
        path: 'admin',
        canActivate: [authGuard],
        data: { roles: ['ADMIN'] },
        children: [
        { path: 'companies', loadComponent: () => import('./pages/admin/admin-companies.page').then((m) => m.AdminCompaniesPage) },
        { path: 'moderation', loadComponent: () => import('./pages/admin/admin-moderation.page').then((m) => m.AdminModerationPage) },
        { path: 'dashboard', loadComponent: () => import('./pages/admin/admin-dashboard.page').then((m) => m.AdminDashboardPage) },
        ],
      },

      { path: '**', loadComponent: () => import('./pages/shared/not-found.page').then((m) => m.NotFoundPage) },
    ],
  },
];
