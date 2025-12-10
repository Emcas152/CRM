import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role.guard';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { Home } from './features/dashboard/home/home';
import { PatientList } from './features/patients/patient-list/patient-list';
import { PatientDetail } from './features/patients/patient-detail/patient-detail';
import { PatientForm } from './features/patients/patient-form/patient-form';
import { PatientProfile } from './features/patients/patient-profile/patient-profile';
import { PatientDocuments } from './features/patients/patient-documents/patient-documents';
import { PatientLoyalty } from './features/patients/patient-loyalty/patient-loyalty';
import { PatientAppointmentRequest } from './features/patients/patient-appointment-request/patient-appointment-request';
import { ProductList } from './features/products/product-list/product-list';
import { ProductForm } from './features/products/product-form/product-form';
import { PosSale } from './features/pos/pos-sale/pos-sale';
import { AppointmentList } from './features/appointments/appointment-list/appointment-list';
import { ProfileComponent } from './features/profile/profile';
import { UserList } from './features/users/user-list';
import { UserForm } from './features/users/user-form';
import { MobileShell } from './mobile/mobile-shell';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: Home,
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'doctor', 'staff'] }
      },
      {
        path: 'patients',
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'doctor', 'staff'] },
        children: [
          { path: '', component: PatientList },
          { path: 'new', component: PatientForm },
          { path: ':id', component: PatientDetail },
          { path: ':id/edit', component: PatientForm }
        ]
      },
      {
        path: 'products',
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'staff'] },
        children: [
          { path: '', component: ProductList },
          { path: 'new', component: ProductForm },
          { path: ':id/edit', component: ProductForm }
        ]
      },
      {
        path: 'pos',
        component: PosSale,
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'staff'] }
      },
      {
        path: 'appointments',
        component: AppointmentList,
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'doctor', 'staff'] }
      },
      {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin', 'doctor', 'staff'] }
      },
      {
        path: 'users',
        canActivate: [roleGuard],
        data: { roles: ['superadmin', 'admin'] },
        children: [
          { path: '', component: UserList },
          { path: 'new', component: UserForm },
          { path: ':id', component: UserForm },
          { path: ':id/edit', component: UserForm }
        ]
      },
      { 
        path: 'my-profile', 
        component: PatientProfile,
        canActivate: [roleGuard],
        data: { roles: ['patient'] }
      },
      { 
        path: 'my-documents', 
        component: PatientDocuments,
        canActivate: [roleGuard],
        data: { roles: ['patient'] }
      },
      { 
        path: 'my-loyalty', 
        component: PatientLoyalty,
        canActivate: [roleGuard],
        data: { roles: ['patient'] }
      },
      { 
        path: 'request-appointment', 
        component: PatientAppointmentRequest,
        canActivate: [roleGuard],
        data: { roles: ['patient'] }
      }
    ]
  },
  {
    path: 'mobile',
    component: MobileShell
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
