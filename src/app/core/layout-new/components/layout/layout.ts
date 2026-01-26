import { Component, inject, DestroyRef, DOCUMENT, Renderer2, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { ToastModule } from 'primeng/toast';

import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { LayoutService } from '../../service/layout.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, Header, Sidebar, RouterModule, ToastModule],
  templateUrl: './layout.html',
})
export class Layout {
  protected readonly layoutService = inject(LayoutService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.layoutService.closeMobileSidebar();
        this.unblockBodyScroll();
      });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.layoutService.sidebarMobileOpen()) {
      return;
    }

    const target = event.target as HTMLElement;
    const sidebar = this.document.querySelector('.layout-sidebar');
    const menuButton = this.document.querySelector('.layout-menu-button');

    const isClickInsideSidebar = sidebar?.contains(target);
    const isClickOnMenuButton = menuButton?.contains(target);

    if (!isClickInsideSidebar && !isClickOnMenuButton) {
      this.layoutService.closeMobileSidebar();
      this.unblockBodyScroll();
    }
  }

  protected onSidebarToggle(): void {
    this.layoutService.toggleSidebar();

    if (this.layoutService.sidebarMobileOpen()) {
      this.blockBodyScroll();
    } else {
      this.unblockBodyScroll();
    }
  }

  private blockBodyScroll(): void {
    this.renderer.addClass(this.document.body, 'blocked-scroll');
  }

  private unblockBodyScroll(): void {
    this.renderer.removeClass(this.document.body, 'blocked-scroll');
  }

  protected get containerClass(): Record<string, boolean> {
    return {
      'layout-sidebar-collapsed': this.layoutService.sidebarCollapsed(),
      'layout-mobile-sidebar-open': this.layoutService.sidebarMobileOpen(),
    };
  }
}
