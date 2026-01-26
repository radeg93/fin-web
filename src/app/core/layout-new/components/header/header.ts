import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';

import { LayoutService } from '../../service/layout.service';
import { AuthStore } from '@core/auth/services/auth.store';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule, StyleClassModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly authStore = inject(AuthStore);
  protected readonly layoutService = inject(LayoutService);

  protected logout(): void {
    this.authStore.logout();
  }
}
