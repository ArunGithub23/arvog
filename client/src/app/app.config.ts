import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { TokenInterceptor } from './core/auth/token.interceptor';
import { ApplicationConfig } from '@angular/core';
import { routes } from './app.routes';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // register the class-based interceptor via DI
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },

    // use interceptors from DI (class-based interceptors)
    provideHttpClient(
      withInterceptorsFromDi()
    )
   ]
};
