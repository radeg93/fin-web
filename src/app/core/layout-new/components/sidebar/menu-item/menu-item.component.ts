import { Component, input, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { MenuItem } from '../../../models/menu.model';
import { LayoutService } from '../../../service/layout.service';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  animations: [
    trigger('submenu', [
      state('collapsed', style({ height: '0', opacity: '0', overflow: 'hidden' })),
      state('expanded', style({ height: '*', opacity: '1' })),
      transition('collapsed <=> expanded', animate('200ms ease-in-out')),
    ]),
  ],
})
export class MenuItemComponent {
  private readonly router = inject(Router);
  private readonly layoutService = inject(LayoutService);

  readonly item = input.required<MenuItem>();
  readonly level = input<number>(0);

  protected expanded = signal(false);

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => {
        this.updateActiveState();
      });
  }

  protected toggleExpand(event: Event): void {
    if (this.item().children?.length) {
      event.preventDefault();
      this.expanded.update((v) => !v);
    }
  }

  protected onItemClick(): void {
    if (!this.layoutService.isDesktop()) {
      this.layoutService.closeMobileSidebar();
    }
  }

  private updateActiveState(): void {
    if (this.item().children?.length) {
      const isChildActive = this.hasActiveChild(this.item().children!);
      if (isChildActive) {
        this.expanded.set(true);
      }
    }
  }

  private hasActiveChild(children: MenuItem[]): boolean {
    for (const child of children) {
      if (child.routerLink && this.router.isActive(child.routerLink.join('/'), { paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' })) {
        return true;
      }
      if (child.children?.length && this.hasActiveChild(child.children)) {
        return true;
      }
    }
    return false;
  }
}
