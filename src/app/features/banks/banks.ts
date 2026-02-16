import { Component, inject } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastService } from '@shared/services/toast.service';
import { AppDialogService } from '@shared/services/dialog.service';
import { TableModule } from 'primeng/table';
import { BankEntity, BankType, Currency } from '@core/api/bank/models/bank';
import { BankStore } from './banks.store';
import { BankFormDialog, BankFormDialogData } from './components/bank-form-dialog/bank-form-dialog';
import { BankFormValue } from './config/bank-form.config';

@Component({
  selector: 'app-banks',
  imports: [CommonModule, ButtonModule, ConfirmDialogModule, TableModule],
  templateUrl: './banks.html',
  styleUrl: './banks.scss',
  providers: [BankStore],
})
export class Banks {
  readonly #confirmationService = inject(ConfirmationService);
  readonly #toastService = inject(ToastService);
  readonly #dialogService = inject(AppDialogService);
  readonly #bankStore = inject(BankStore);

  protected readonly banks = this.#bankStore.banksValue;

  protected openCreateDialog(): void {
    const { result$ } = this.#dialogService.open<BankFormValue, BankFormDialogData>(
      BankFormDialog,
      { header: 'Add New Bank' }
    );

    result$.subscribe((value) => {
      if (value) {
        this.#saveBank(value, 'create');
      }
    });
  }

  protected openEditDialog(bank: BankEntity): void {
    const initialData: Partial<BankFormValue> = {
      name: bank.name,
      branch: bank.branch,
      type: BankType.Bank,
      currency: 'EUR' as Currency,
      notes: '',
      isActive: true,
    };

    const { result$ } = this.#dialogService.open<BankFormValue, BankFormDialogData>(
      BankFormDialog,
      {
        header: 'Edit Bank',
        data: { bank: initialData },
      }
    );

    result$.subscribe((value) => {
      if (value) {
        this.#saveBank(value, 'edit', bank.id);
      }
    });
  }

  async #saveBank(value: BankFormValue, mode: 'create' | 'edit', id?: number): Promise<void> {
    const bankData = { name: value.name, branch: value.branch };

    const result =
      mode === 'create'
        ? await this.#bankStore.saveBank(bankData)
        : await this.#bankStore.updateBank({ id: id!, bank: bankData });

    if (result.status === 'error') {
      this.#toastService.showError('Failed to save bank');
    }

    if (result.status === 'success') {
      this.#toastService.showSuccess(
        mode === 'create' ? 'Bank created successfully' : 'Bank updated successfully'
      );
    }
  }

  protected delete(bank: BankEntity): void {
    this.#confirmationService.confirm({
      message: 'Are you sure you want to delete ' + bank.name + '?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.#bankStore.deleteBank(bank.id);
      },
    });
  }
}
