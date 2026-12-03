import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsRoutingModule } from './settings-routing.module';
import {
  DxTextBoxModule,
  DxButtonModule,
  DxValidatorModule,
  DxTooltipModule,
  DxPopupModule,
  DxDataGridModule,
  DxValidationGroupModule,
  DxSelectBoxModule,
  DxDateBoxModule,
  DxToolbarModule,
  DxCheckBoxModule,
  DxTextAreaModule,
  DxFormModule,
  DxRadioGroupModule,
  DxFileUploaderModule,
  DxProgressBarModule,
  DxDropDownBoxModule,
  DxTabPanelModule,
  DxTabsModule,
  DxNumberBoxModule,
  DxLoadIndicatorModule,
  DxTemplateModule,
  DxSwitchModule,
  DxTagBoxModule,
} from 'devextreme-angular';
import { CardAuthModule } from 'src/app/components/library/card-auth/card-auth.component';
import { ResetPasswordFormModule } from 'src/app/components/library/reset-password-form/reset-password-form.component';
import { LoginFormModule } from 'src/app/components/library/login-form/login-form.component';
import { CreateAccountFormModule } from 'src/app/components/library/create-account-form/create-account-form.component';
import { FormPopupModule } from 'src/app/components/utils/form-popup/form-popup.component';
import { DxScrollViewModule } from 'devextreme-angular/ui/scroll-view';
import { DxBulletModule } from 'devextreme-angular/ui/bullet';
import { DxFunnelModule } from 'devextreme-angular/ui/funnel';
import { DxPieChartModule } from 'devextreme-angular/ui/pie-chart';
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { CardAnalyticsModule } from 'src/app/components/library/card-analytics/card-analytics.component';
import { ToolbarAnalyticsModule } from 'src/app/components/utils/toolbar-analytics/toolbar-analytics.component';
import { DxLoadPanelModule } from 'devextreme-angular/ui/load-panel';
import { ApplyPipeModule } from 'src/app/pipes/apply.pipe';
import { ConversionCardModule } from 'src/app/components/utils/conversion-card/conversion-card.component';
import { RevenueAnalysisCardModule } from 'src/app/components/utils/revenue-analysis-card/revenue-analysis-card.component';
import { RevenueCardModule } from 'src/app/components/utils/revenue-card/revenue-card.component';
import { RevenueSnapshotCardModule } from 'src/app/components/utils/revenue-snapshot-card/revenue-snapshot-card.component';
import { OpportunitiesTickerModule } from 'src/app/components/utils/opportunities-ticker/opportunities-ticker.component';
import { RevenueTotalTickerModule } from 'src/app/components/utils/revenue-total-ticker/revenue-total-ticker.component';
import { ConversionTickerModule } from 'src/app/components/utils/conversion-ticker/conversion-ticker.component';
import { LeadsTickerModule } from 'src/app/components/utils/leads-ticker/leads-ticker.component';
import { CustomDatePopupModule } from 'src/app/components/utils/custom-date-popup/custom-date-popup.component';
import { DxReportDesignerModule, DxReportViewerModule } from 'devexpress-reporting-angular';
import { FormTextboxModule } from 'src/app/components/utils/form-textbox/form-textbox.component';
import {
  DxoItemModule,
  DxoFormItemModule,
  DxoLookupModule,
  DxiItemModule,
  DxiGroupModule,
  DxoSummaryModule,
  DxiButtonModule,
} from 'devextreme-angular/ui/nested';
import { FormsModule } from '@angular/forms';
import { FormPhotoModule } from 'src/app/components/utils/form-photo/form-photo.component';
import { ProfileCardModule } from 'src/app/components/library/profile-card/profile-card.component';
import { ChangeProfilePasswordFormModule } from 'src/app/components/library/change-profile-password-form/change-profile-password-form.component';
import { PhonePipeModule } from 'src/app/pipes/phone.pipe';
import { ResetPasswordComponent } from './pages/auth/reset-password/reset-password.component';
import { AppResetPasswordComponent } from './pages/auth/reset-password-form/reset-password-form.component';
import { AppSignInComponent } from './pages/auth/sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from './pages/auth/sign-up-form/sign-up-form.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { AnalyticsDashboardComponent } from './pages/dashboard/analytics-dashboard/analytics-dashboard.component';
import { AnalyticsDashboardVeztaMedicalComponent } from './pages/dashboard/analytics-dashboard-vezta-medical/analytics-dashboard-vezta-medical.component';
import { DashboardMarkComponent } from './pages/dashboard/dashboard-mark/dashboard-mark.component';
import { DocumentTemplatesListComponent } from './pages/document-templates/document-templates-list/document-templates-list.component';
import { EmailSettingComponent } from './pages/email-settings/email-setting/email-setting.component';
import { EmailSettingFormComponent } from './pages/email-settings/email-setting-form/email-setting-form.component';
import { PendingActivityComponent } from './pages/pending-activity/pending-activity.component';
import { SettingsListComponent } from './pages/prefix-settings/settings-list/settings-list.component';
import { ReportDesignerComponent } from './pages/report-designer/report-designer.component';
import { SecurityPolicyComponent } from './pages/security-policy/security-policy-list/security-policy.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';

@NgModule({
  declarations: [
    ResetPasswordComponent,
    AppResetPasswordComponent,
    AppSignInComponent,
    AppSignUpComponent,
    ChangePasswordComponent,
    AnalyticsDashboardComponent,
    AnalyticsDashboardVeztaMedicalComponent,
    DashboardMarkComponent,
    DocumentTemplatesListComponent,
    EmailSettingComponent,
    EmailSettingFormComponent,
    PendingActivityComponent,
    SettingsListComponent,
    SecurityPolicyComponent,
    UserProfileComponent,
  ],
  exports: [
    ResetPasswordComponent,
    AppResetPasswordComponent,
    AppSignInComponent,
    AppSignUpComponent,
    ChangePasswordComponent,
    AnalyticsDashboardComponent,
    AnalyticsDashboardVeztaMedicalComponent,
    DashboardMarkComponent,
    DocumentTemplatesListComponent,
    EmailSettingComponent,
    EmailSettingFormComponent,
    PendingActivityComponent,
    SettingsListComponent,
    ReportDesignerComponent,
    SecurityPolicyComponent,
    UserProfileComponent,
  ],
  imports: [
    CommonModule,
    SettingsRoutingModule,
    ReportDesignerComponent,
    DxTextBoxModule,
    DxButtonModule,
    DxValidatorModule,
    DxTooltipModule,
    DxPopupModule,
    CardAuthModule,
    ResetPasswordFormModule,
    LoginFormModule,
    CreateAccountFormModule,
    DxDataGridModule,
    FormPopupModule,
    DxValidationGroupModule,
    DxScrollViewModule,
    DxBulletModule,
    DxFunnelModule,
    DxPieChartModule,
    DxChartModule,
    CardAnalyticsModule,
    ToolbarAnalyticsModule,
    DxLoadPanelModule,
    ApplyPipeModule,
    ConversionCardModule,
    RevenueAnalysisCardModule,
    RevenueCardModule,
    RevenueSnapshotCardModule,
    OpportunitiesTickerModule,
    RevenueTotalTickerModule,
    ConversionTickerModule,
    LeadsTickerModule,
    DxSelectBoxModule,
    DxDateBoxModule,
    CustomDatePopupModule,
    DxToolbarModule,
    DxReportDesignerModule,
    DxReportViewerModule,
    DxCheckBoxModule,
    DxTextAreaModule,
    DxFormModule,
    FormTextboxModule,
    DxRadioGroupModule,
    DxFileUploaderModule,
    DxoItemModule,
    DxoFormItemModule,
    DxoLookupModule,
    DxProgressBarModule,
    DxDropDownBoxModule,
    DxiItemModule,
    DxTabPanelModule,
    DxTabsModule,
    DxiGroupModule,
    FormsModule,
    DxNumberBoxModule,
    DxoSummaryModule,
    DxiButtonModule,
    DxLoadIndicatorModule,
    DxTemplateModule,
    DxSwitchModule,
    DxTagBoxModule,
    FormPhotoModule,
    ProfileCardModule,
    ChangeProfilePasswordFormModule,
    PhonePipeModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SettingsModule {}
