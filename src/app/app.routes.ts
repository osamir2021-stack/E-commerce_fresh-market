import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Home',
  },
  {
    path: 'shop',
    loadComponent: () => import('./features/shop/shop.component').then((m) => m.ShopComponent),
    title: 'Shop',
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then((m) => m.WishlistComponent),
    title: 'Wishlist',
    canActivate: [authGuard],
  },
  {
    path: 'wishlists',
    redirectTo: 'wishlist',
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component').then((m) => m.CartComponent),
    title: 'Cart',
    canActivate: [authGuard],
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brandes/brandes.component').then((m) => m.BrandesComponent),
    title: 'Brands',
  },
  {
    path: 'brandes',
    redirectTo: 'brands',
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then((m) => m.CategoriesComponent),
    title: 'Categories',
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search.component').then((m) => m.SearchComponent),
    title: 'Search',
  },
  {
    path: 'details',
    loadComponent: () =>
      import('./features/details/details.component').then((m) => m.DetailsComponent),
    title: 'Details',
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/checkout.component').then((m) => m.CheckoutComponent),
    title: 'Checkout',
    canActivate: [authGuard],
  },
  {
    path: 'orders',
    loadComponent: () =>
      import('./features/orders/orders.component').then((m) => m.OrdersComponent),
    title: 'Orders',
    canActivate: [authGuard],
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
    title: 'Login',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then((m) => m.RegisterComponent),
    title: 'Register',
  },
  {
    path: 'forgot',
    loadComponent: () =>
      import('./features/forgot/forgot.component').then((m) => m.ForgotComponent),
    title: 'Forgot Password',
  },
  {
    path: 'verify',
    loadComponent: () =>
      import('./features/verify/verify.component').then((m) => m.VerifyComponent),
    title: 'Verify Code',
  },
  {
    path: 'reset',
    loadComponent: () => import('./features/reset/reset.component').then((m) => m.ResetComponent),
    title: 'Reset Password',
  },
  {
    path: 'account/settings',
    loadComponent: () =>
      import('./features/account/settings/settings.component').then((m) => m.SettingsComponent),
    title: 'Account Settings',
    canActivate: [authGuard],
  },
  {
    path: 'account/addresses',
    loadComponent: () =>
      import('./features/account/addresses/addresses.component').then((m) => m.AddressesComponent),
    title: 'My Addresses',
    canActivate: [authGuard],
  },
  {
    path: 'account',
    redirectTo: 'account/settings',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then((m) => m.NotfoundComponent),
    title: 'Not Found',
  },
];
