import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/core/app.config';
import { App } from './app/core/app';
import { inject } from '@vercel/analytics';

inject();

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
