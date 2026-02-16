import { Component, computed, effect, inject, model, signal } from '@angular/core';
import { FormField, form, required, schema, submit } from '@angular/forms/signals';
import { AccountStore } from '../../account.store';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FinInput } from '@shared/components/fin-input/fin-input';
import { FinSelect } from '@shared/components/fin-select/fin-select';
import { ToastService } from '@shared/services/toast.service';

interface TransferMoneyFormData {
  fromAccountId: number | null;
  toAccountId: number | null;
  amount: number;
}

const defaultTransferMoneyFormData: TransferMoneyFormData = {
  fromAccountId: null,
  toAccountId: null,
  amount: 0,
};

export const transferMoneySchema = schema<TransferMoneyFormData>((schemaPath) => {
  required(schemaPath.fromAccountId, { message: 'This field is required' });
  required(schemaPath.toAccountId, { message: 'This field is required' });
  required(schemaPath.amount, { message: 'This field is required' });
});

@Component({
  selector: 'app-transfer-money',
  imports: [FormField, CardModule, ButtonModule, DialogModule, FinInput, FinSelect],
  templateUrl: './transfer-money.html',
  styleUrl: './transfer-money.scss',
})
export class TransferMoney {
  readonly #accountStore = inject(AccountStore);
  readonly #toastService = inject(ToastService);
  readonly visibleDialog = model<boolean>(false);
  protected readonly transferMoneyFormData = signal<TransferMoneyFormData>(
    defaultTransferMoneyFormData
  );

  protected readonly form = form(this.transferMoneyFormData, transferMoneySchema);

  protected readonly accounts = this.#accountStore.accountsValue;

  protected readonly accountsFromOptions = computed(() => {
    return (this.accounts() ?? []).filter((account) => account.id !== this.form.toAccountId().value());
  });

  protected readonly accountsToOptions = computed(() => {
    return (this.accounts() ?? []).filter((account) => account.id !== this.form.fromAccountId().value());
  });

  protected readonly formInvalid = computed(() => {
    return this.form().invalid() || this.form().submitting();
  });

  save(): void {
    submit(this.form, async (form) => {
      const result = await this.#accountStore.transferMoney(form().value());

      if (result.status === 'error') {
        this.#toastService.showError('Failed to transfer money');
      }

      if (result.status === 'success') {
        this.#toastService.showSuccess('Money transferred successfully');
      }

      this.visibleDialog.set(false);
      return null;
    });
  }
}
