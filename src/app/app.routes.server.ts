import { RenderMode, ServerRoute } from '@angular/ssr';

// Keep this list in sync with the routable pages in `app.routes.ts`.
// Known pages are prerendered at build time; anything else (including the
// wildcard NotFound route) is rendered on demand so unknown URLs never fall
// through to Express' default "Cannot GET" response.
const prerenderedRoutes = [
  '',
  'shop',
  'wishlist',
  'cart',
  'brands',
  'categories',
  'search',
  'details',
  'checkout',
  'orders',
  'login',
  'register',
  'forgot',
  'verify',
  'reset',
  'account/settings',
  'account/addresses',
];

export const serverRoutes: ServerRoute[] = [
  ...prerenderedRoutes.map<ServerRoute>((path) => ({
    path,
    renderMode: RenderMode.Prerender,
  })),
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
