import { mergeApplicationConfig } from '@angular/core';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering, RenderMode, ServerRoute, withRoutes } from '@angular/ssr';
import { App } from './app/core/app';
import { appConfig } from './app/core/app.config';
import { routes } from './app/core/app.routes';

const serverRoutes: ServerRoute[] = [
  ...routes
    .filter((route) => route.path !== '**' && route.redirectTo === undefined)
    .map<ServerRoute>((route) => ({ path: route.path!, renderMode: RenderMode.Prerender })),
  { path: '**', renderMode: RenderMode.Client },
];

const config = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
});

export default (context: BootstrapContext) => bootstrapApplication(App, config, context);
