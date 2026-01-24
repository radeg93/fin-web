import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';

import { Editor } from './components/editor/editor';
import { AccountStore } from './account.store';
import { TransferMoney } from './components/transfer-money/transfer-money';

@Component({
  selector: 'app-accounts',
  imports: [
    CommonModule,
    CurrencyPipe,
    CardModule,
    ButtonModule,
    SelectModule,
    InputTextModule,
    DialogModule,
    Editor,
    TransferMoney,
  ],
  templateUrl: './accounts.html',
  styleUrl: './accounts.scss',
  providers: [AccountStore],
})
export class Accounts {
  readonly #accountStore = inject(AccountStore);
  protected readonly visibleEditDialog = signal<boolean>(false);
  protected readonly visibleTransferMoneyDialog = signal<boolean>(false);
  protected readonly accounts = this.#accountStore.accountsValue;

  editAccount(id: number) {
    this.#accountStore.setEditMode(id);
    this.visibleEditDialog.set(true);
  }
}
