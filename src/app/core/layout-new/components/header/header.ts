import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { Configurator } from '../configurator/configurator';
import { LayoutService } from '../../service/layout.service';
import { AuthStore } from '@core/auth/services/auth.store';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule, StyleClassModule, Configurator],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly #authStore = inject(AuthStore);
  readonly layoutService = inject(LayoutService);
  items!: MenuItem[];

  toggleDarkMode() {
    this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  }

  logout() {
    this.#authStore.logout();
  }
}
