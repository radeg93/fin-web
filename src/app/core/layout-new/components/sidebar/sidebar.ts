import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuItem } from '../../models/menu.model';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { LayoutService } from '../../service/layout.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MenuItemComponent],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly layoutService = inject(LayoutService);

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
      children: [
        {
          label: 'Monthly Report',
          icon: 'pi pi-fw pi-calendar',
          routerLink: ['/reports/monthly'],
        },
        {
          label: 'Annual Report',
          icon: 'pi pi-fw pi-calendar-plus',
          routerLink: ['/reports/annual'],
        },
        {
          label: 'Categories',
          icon: 'pi pi-fw pi-tags',
          children: [
            {
              label: 'By Income',
              routerLink: ['/reports/categories/income'],
            },
            {
              label: 'By Expense',
              routerLink: ['/reports/categories/expense'],
            },
          ],
        },
      ],
    },
  ]);
}
