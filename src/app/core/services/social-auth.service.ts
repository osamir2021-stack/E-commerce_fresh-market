import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

export type SocialProvider = 'google' | 'facebook';

export interface SocialProfile {
  name: string;
  email: string;
}

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleSdk {
  accounts: {
    oauth2: {
      initTokenClient(options: {
        client_id: string;
        scope: string;
        callback: (response: GoogleTokenResponse) => void;
      }): { requestAccessToken(options: { prompt: string }): void };
    };
  };
}

interface FacebookLoginResponse {
  authResponse: { accessToken: string } | null;
}

interface FacebookProfileResponse {
  name?: string;
  email?: string;
  error?: { message?: string };
}

interface FacebookSdk {
  init(options: { appId: string; cookie: boolean; xfbml: boolean; version: string }): void;
  login(
    callback: (response: FacebookLoginResponse) => void,
    options: { scope: string },
  ): void;
  api(
    path: string,
    options: { fields: string },
    callback: (response: FacebookProfileResponse) => void,
  ): void;
}

declare global {
  interface Window {
    google?: GoogleSdk;
    FB?: FacebookSdk;
  }
}

@Injectable({ providedIn: 'root' })
export class SocialAuthService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly googleReady = signal(false);
  readonly facebookReady = signal(false);
  readonly googleClientConfigured = environment.googleClientId.length > 0;
  readonly facebookAppConfigured = environment.facebookAppId.length > 0;

  private googleLoadError: string | null = null;
  private facebookLoadError: string | null = null;
  private googleSdkPromise?: Promise<void>;
  private facebookSdkPromise?: Promise<void>;

  constructor() {
    this.initialize();
  }

  signIn(provider: SocialProvider): Promise<SocialProfile> {
    return provider === 'google' ? this.signInWithGoogle() : this.signInWithFacebook();
  }

  private initialize(): void {
    if (!this.isBrowser) {
      return;
    }

    if (this.googleClientConfigured) {
      void this.loadGoogleSdk().then(
        () => this.googleReady.set(true),
        (error: unknown) => {
          this.googleLoadError = this.errorMessage(error, 'Could not load Google sign-in.');
        },
      );
    }

    if (this.facebookAppConfigured) {
      void this.loadFacebookSdk().then(
        () => this.facebookReady.set(true),
        (error: unknown) => {
          this.facebookLoadError = this.errorMessage(error, 'Could not load Facebook sign-in.');
        },
      );
    }
  }

  private signInWithGoogle(): Promise<SocialProfile> {
    if (!this.googleClientConfigured) {
      return Promise.reject(
        new Error('Google sign-in is not configured. Add a Google Web Client ID to the environment.'),
      );
    }
    if (!this.googleReady() || !window.google) {
      return Promise.reject(
        new Error(this.googleLoadError ?? 'Google sign-in is still loading. Please try again.'),
      );
    }

    return new Promise((resolve, reject) => {
      const tokenClient = window.google!.accounts.oauth2.initTokenClient({
        client_id: environment.googleClientId,
        scope: 'openid email profile',
        callback: async (response) => {
          if (response.error || !response.access_token) {
            reject(new Error(response.error_description ?? 'Google sign-in was cancelled.'));
            return;
          }

          try {
            const profileResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${response.access_token}` },
            });
            if (!profileResponse.ok) {
              throw new Error('Google could not verify your account. Please try again.');
            }
            resolve(this.readProfile(await profileResponse.json()));
          } catch (error) {
            reject(error);
          }
        },
      });
      tokenClient.requestAccessToken({ prompt: 'select_account' });
    });
  }

  private signInWithFacebook(): Promise<SocialProfile> {
    if (!this.facebookAppConfigured) {
      return Promise.reject(
        new Error('Facebook sign-in is not configured. Add a Facebook App ID to the environment.'),
      );
    }
    if (!this.facebookReady() || !window.FB) {
      return Promise.reject(
        new Error(this.facebookLoadError ?? 'Facebook sign-in is still loading. Please try again.'),
      );
    }

    return new Promise((resolve, reject) => {
      window.FB!.login(
        (loginResponse) => {
          if (!loginResponse.authResponse?.accessToken) {
            reject(new Error('Facebook sign-in was cancelled.'));
            return;
          }
          window.FB!.api('/me', { fields: 'name,email' }, (profile) => {
            if (profile.error) {
              reject(new Error(profile.error.message ?? 'Facebook could not verify your account.'));
              return;
            }
            try {
              resolve(this.readProfile(profile));
            } catch (error) {
              reject(error);
            }
          });
        },
        { scope: 'public_profile,email' },
      );
    });
  }

  private loadGoogleSdk(): Promise<void> {
    this.googleSdkPromise ??= this.loadScript(
      'google-identity-services',
      'https://accounts.google.com/gsi/client',
      () => Boolean(window.google?.accounts.oauth2),
    );
    return this.googleSdkPromise;
  }

  private loadFacebookSdk(): Promise<void> {
    this.facebookSdkPromise ??= this.loadScript(
      'facebook-jssdk',
      'https://connect.facebook.net/en_US/sdk.js',
      () => Boolean(window.FB),
    ).then(() => {
      if (!window.FB) {
        throw new Error('Facebook SDK did not initialize.');
      }
      window.FB.init({
        appId: environment.facebookAppId,
        cookie: true,
        xfbml: false,
        version: 'v24.0',
      });
    });
    return this.facebookSdkPromise;
  }

  private loadScript(id: string, src: string, isLoaded: () => boolean): Promise<void> {
    if (isLoaded()) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = this.document.createElement('script');
      script.id = id;
      script.src = src;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (isLoaded()) {
          resolve();
        } else {
          reject(new Error('The sign-in provider script loaded without initializing.'));
        }
      };
      script.onerror = () => reject(new Error('The sign-in provider script could not be loaded.'));
      this.document.head.appendChild(script);
    });
  }

  private readProfile(value: unknown): SocialProfile {
    if (!value || typeof value !== 'object') {
      throw new Error('The provider returned an invalid account profile.');
    }
    const profile = value as Record<string, unknown>;
    if (typeof profile['email'] !== 'string' || typeof profile['name'] !== 'string') {
      throw new Error('The provider did not share your name and email address.');
    }
    return { name: profile['name'], email: profile['email'] };
  }

  private errorMessage(error: unknown, fallback: string): string {
    return error instanceof Error ? error.message : fallback;
  }
}
