import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  collapsed = signal(false);

  items = signal([
    { icon: '🏠', label: 'Dashboard', path: 'dashboard' },
    { icon: '👥', label: 'Bank accounts', path: 'bank-accounts' },
    { icon: '💰', label: 'Investments', path: 'investments' },
    { icon: '📊', label: 'Reports', path: 'reports' },
  ]);

  toggleSidebar() {
    this.collapsed.update((value) => !value);
  }
}
