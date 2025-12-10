import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { environment } from './environments/environment';

// Forzar inclusión del API URL de producción en el bundle y mostrarlo en consola
console.log('API URL:', environment.apiUrl);

// Merge BrowserAnimationsModule into existing appConfig providers
const mergedConfig = {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    importProvidersFrom(BrowserAnimationsModule)
  ]
};

bootstrapApplication(App, mergedConfig)
  .catch((err) => console.error(err));
