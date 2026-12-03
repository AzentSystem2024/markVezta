import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouteReuseStrategy } from '@angular/router';
import {
  DxSelectBoxModule,
  DxTemplateModule,
  DxChartModule,
  DxPieChartModule,
  DxTagBoxModule,
  DxRadioGroupModule,
  DxDateBoxModule,
  DxButtonModule,
  DxFormModule,
} from 'devextreme-angular';
import { AppComponent } from './app.component';
import { SideNavOuterToolbarModule, SingleCardModule } from './layouts';
import { UnauthenticatedContentModule } from './layouts/unauthenticated-content/unauthenticated-content';
import {
  AppFooterModule,
  ResetPasswordFormModule,
  CreateAccountFormModule,
  ChangePasswordFormModule,
  LoginFormModule,
  ToastContainerModule,
} from './components';
import { TaskListModule } from 'src/app/components/library/task-list-grid/task-list-grid.component';
import { TooltipCellModule } from './components/utils/tooltip-cell/tooltip-cell.component';
import { CustomDatePopupModule } from './components/utils/custom-date-popup/custom-date-popup.component';
import {
  AuthService,
  ScreenService,
  AppInfoService,
  DataService,
  ToastService,
  ThemeService,
} from './services';
import { AuthInterceptor } from './services/auth.interceptor';
import { CustomReuseStrategy } from './custome-reuse-strategy';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SideNavOuterToolbarModule,
    SingleCardModule,
    UnauthenticatedContentModule,
    AppFooterModule,
    ResetPasswordFormModule,
    CreateAccountFormModule,
    ChangePasswordFormModule,
    LoginFormModule,
    ToastContainerModule,
    TaskListModule,
    TooltipCellModule,
    CustomDatePopupModule,
    ReactiveFormsModule,
    DxSelectBoxModule,
    DxTemplateModule,
    DxChartModule,
    DxPieChartModule,
    DxTagBoxModule,
    DxRadioGroupModule,
    DxDateBoxModule,
    DxButtonModule,
    DxFormModule,
  ],
  providers: [
    AuthService,
    ScreenService,
    AppInfoService,
    ThemeService,
    DataService,
    ToastService,
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
