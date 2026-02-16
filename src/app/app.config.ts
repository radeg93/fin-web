import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import { DialogService } from 'primeng/dynamicdialog';
import { routes } from './app.routes';
import Aura from '@primeuix/themes/aura';
import { authInterceptor } from './core/auth';
import { Configuration } from '@core/api/configuration';
import { ConfirmationService, MessageService } from 'primeng/api';
import { provideDynamicForm } from '@ng-forge/dynamic-forms';
import { withPrimeNGFields } from '@ng-forge/dynamic-forms-primeng';
import { provideHashbrown } from '@hashbrownai/angular';

/**
 * API Configuration with HttpOnly Cookie Support
 * withCredentials: true ensures cookies are sent with every request
 */
export const apiConfiguration = new Configuration({
  withCredentials: true, // Essential for HttpOnly cookies to work
  basePath: 'http://localhost:3000', // Update with your API base URL
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      withEnabledBlockingInitialNavigation()
    ),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } } }),
    DialogService,
    MessageService,
    ConfirmationService,
    { provide: Configuration, useValue: apiConfiguration },
    provideDynamicForm(...withPrimeNGFields({ variant: 'outlined' })),
    provideHashbrown({
      baseUrl: 'http://localhost:3000/ai/chat',
      middleware: [
        (req) => ({ ...req, credentials: 'include' as RequestCredentials }),  
      ],
    }),
  ],
};
