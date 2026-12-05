import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@vercel/analytics';
import { appConfig } from './app/core/app.config';
import { App } from './app/core/app';

inject();

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
