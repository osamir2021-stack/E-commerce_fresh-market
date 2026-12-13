# ECommerce

> **Live preview:** https://osamir2021-stack.github.io/E-commerce_fresh-market/

FreshCart is an Angular 22 storefront with Tailwind CSS, prerendered SSR pages, cart,
wishlist, checkout, and account screens backed by demo data.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.5.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Deploying the preview

The preview at the top of this file is served by GitHub Pages from the `gh-pages`
branch. All routes are prerendered at build time, so no Node server is required.

```bash
npx ng build --configuration production --base-href /E-commerce_fresh-market/
```

Then publish the browser build:

1. Copy the contents of `dist/E-commerce/browser/` to the root of the `gh-pages` branch.
2. Copy `index.csr.html` to `404.html` so unknown URLs still boot the app.
3. Add an empty `.nojekyll` file at the root.
4. Commit and push the `gh-pages` branch.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

Application TypeScript and Angular templates are compiled in strict mode. Shop and search results use signal-driven pagination (12 products per page), with the page reset when search filters change.

The verified checks for this workspace are:

```bash
npm run build
npx ng test --watch=false
```

There is currently no lint script configured in `package.json`.

## Google and Facebook sign-in

Set `googleClientId` and `facebookAppId` in `src/environments/environment.development.ts` for local development and in `src/environments/environment.ts` for production builds. These are public client identifiers, not client secrets. Configure the corresponding authorized JavaScript origins in Google Cloud and Facebook, including `http://localhost:4200` for local development. Leave a provider ID empty to keep that provider unconfigured.

The provider SDKs are loaded only when the corresponding ID is configured. The browser uses the provider profile to create a local FreshCart demo session; this is not backend verification. A production backend must verify provider tokens before creating an authenticated session.

## Registration API integration

Set `registrationApiUrl` in `src/environments/environment.development.ts` and `src/environments/environment.ts` to the ASP.NET Core registration endpoint (for example, `/api/auth/register`). The registration service sends a `POST` request with `name`, `email`, `password`, and `phoneNumber`; password confirmation and terms acceptance are client-side only and are not sent. The endpoint can return ASP.NET Core `ValidationProblemDetails` errors, and a `409 Conflict` is treated as a duplicate email. The URL is intentionally empty by default, so registration displays a configuration error rather than simulating account creation.

## Demo data and backend requirements

The catalog, inventory flags, cart, wishlist, addresses, and orders are currently seeded in browser application code. The configured `baseurl` is not wired to those APIs. Checkout creates only a local demo order; it does not reserve stock, validate prices, create an order on a server, or process a payment. Cash on delivery is the only selectable demo option; online card payment is intentionally unavailable.

Email/password sign-in still uses a local demo profile and does not verify credentials. Registration uses the configured endpoint described above, and is unavailable when no endpoint is configured. Password recovery, email verification, and password changes are unavailable until an authentication backend is connected. Do not use local demo state as authorization or as a source of trusted order totals. A production deployment needs server-side identity/token verification, authoritative inventory/pricing/order validation, and an integrated payment provider.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
