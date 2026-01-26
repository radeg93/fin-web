import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface LayoutState {
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
}

const DESKTOP_BREAKPOINT = 991;

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  private readonly platformId = inject(PLATFORM_ID);

  private readonly state = signal<LayoutState>({
    sidebarCollapsed: false,
    sidebarMobileOpen: false,
  });

  readonly sidebarCollapsed = computed(() => this.state().sidebarCollapsed);
  readonly sidebarMobileOpen = computed(() => this.state().sidebarMobileOpen);
  readonly isSidebarVisible = computed(() => !this.isDesktop() ? this.state().sidebarMobileOpen : !this.state().sidebarCollapsed);

  toggleSidebar(): void {
    if (this.isDesktop()) {
      this.state.update((s) => ({ ...s, sidebarCollapsed: !s.sidebarCollapsed }));
    } else {
      this.state.update((s) => ({ ...s, sidebarMobileOpen: !s.sidebarMobileOpen }));
    }
  }

  closeMobileSidebar(): void {
    this.state.update((s) => ({ ...s, sidebarMobileOpen: false }));
  }

  isDesktop(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    return window.innerWidth > DESKTOP_BREAKPOINT;
  }
}
