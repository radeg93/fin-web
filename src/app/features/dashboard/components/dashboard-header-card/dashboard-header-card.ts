import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-header-card',
  imports: [CurrencyPipe],
  templateUrl: './dashboard-header-card.html',
  styleUrl: './dashboard-header-card.scss',
  // host: {
  //   class: 'contents',
  // },
})
export class DashboardHeaderCard {
  readonly title = input.required<string>();
  readonly value = input.required<number>();
  readonly iconStyle = input.required<string>();
}
