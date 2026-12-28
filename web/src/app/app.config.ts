import {
  type ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { AnaliticaService } from '@core/analitica/analitica.service';
import { recuperarCarga } from '@core/routing/recuperar-carga';
import { TituloPaginaStrategy } from '@core/routing/titulo-pagina.strategy';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      withNavigationErrorHandler((error) => void recuperarCarga(error)),
    ),
    { provide: TitleStrategy, useClass: TituloPaginaStrategy },
    provideAppInitializer(() => inject(AnaliticaService).inicializar()),
  ],
};
