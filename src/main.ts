import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Importa Zone.js para Karma (aunque uses zoneless)
import 'zone.js';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
