import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from 'src/app/services';
import { AppResetPasswordComponent } from './pages/auth/reset-password-form/reset-password-form.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { AnalyticsDashboardVeztaMedicalComponent } from './pages/dashboard/analytics-dashboard-vezta-medical/analytics-dashboard-vezta-medical.component';
import { AnalyticsDashboardComponent } from './pages/dashboard/analytics-dashboard/analytics-dashboard.component';
import { DashboardMarkComponent } from './pages/dashboard/dashboard-mark/dashboard-mark.component';
import { EmailSettingComponent } from './pages/email-settings/email-setting/email-setting.component';
import { SettingsListComponent } from './pages/prefix-settings/settings-list/settings-list.component';
import { ReportDesignerComponent } from './pages/report-designer/report-designer.component';
import { SecurityPolicyComponent } from './pages/security-policy/security-policy-list/security-policy.component';

const routes: Routes = [
  {
    path: 'analytics-dashboard',
    component: AnalyticsDashboardComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'vezta-dashboard',
    component: AnalyticsDashboardVeztaMedicalComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'change-password',
    component: ChangePasswordComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'security-policy',
    component: SecurityPolicyComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'reset-password-form',
    component: AppResetPasswordComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'settings',
    component: SettingsListComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'mark-dashboard',
    component: DashboardMarkComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'report-designer',
    component: ReportDesignerComponent,
    canActivate: [AuthGuardService],
  },
  {
    path: 'email-settings',
    component: EmailSettingComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SettingsRoutingModule {}
