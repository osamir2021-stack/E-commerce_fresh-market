import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

type FlowbiteModule = typeof import('flowbite');

@Injectable({ providedIn: 'root' })
export class FlowbiteService {
  private platformId = inject(PLATFORM_ID);

  loadFlowbite(callback: (flowbite: FlowbiteModule) => void): void {
    if (isPlatformBrowser(this.platformId)) {
      import('flowbite').then((flowbite) => {
        callback(flowbite);
      });
    }
  }
}
