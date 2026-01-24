import { Component, signal } from '@angular/core';

import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly menuItems = signal<MenuItem[]>([
    {
      label: 'Dashboard',
      icon: 'pi pi-fw pi-home',
      routerLink: ['/dashboard'],
    },
    {
      label: 'Banks',
      icon: 'pi pi-fw pi-building-columns',
      routerLink: ['/banks'],
    },
    {
      label: 'Accounts',
      icon: 'pi pi-fw pi-wallet',
      routerLink: ['/accounts'],
    },
    {
      label: 'Transactions',
      icon: 'pi pi-fw pi-arrow-right-arrow-left',
      routerLink: ['/transactions'],
    },
    {
      label: 'Budgets',
      icon: 'pi pi-fw pi-money-bill',
      routerLink: ['/budgets'],
    },
    {
      label: 'Investments',
      icon: 'pi pi-fw pi-chart-line',
      routerLink: ['/investments'],
    },
    {
      label: 'Reports',
      icon: 'pi pi-fw pi-chart-bar',
      routerLink: ['/reports'],
    },
  ]);

  protected itemClick(event: Event) {
    event.preventDefault();
  }
}
