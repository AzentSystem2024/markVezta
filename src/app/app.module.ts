import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouteReuseStrategy } from '@angular/router';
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
import {
  AppConfigService,
  AuthService,
  ScreenService,
  AppInfoService,
  DataService,
  ToastService,
  ThemeService,
} from './services';

export function initializeAppConfig(appConfigService: AppConfigService) {
  return () => appConfigService.loadConfig();
}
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
  ],
  providers: [
    AppConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAppConfig,
      deps: [AppConfigService],
      multi: true,
    },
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
