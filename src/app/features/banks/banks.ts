import { Component, inject, OnInit, signal, computed, linkedSignal } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastService } from '@shared/services/toast.service';
import { TableModule } from 'primeng/table';
import { BankService } from '@core/api/bank/services/bank';
import { BankEntity, CreateBankDto } from '@core/api/bank/models/bank';
import { Field, form, required, schema, submit } from '@angular/forms/signals';
import { BankStore } from './banks.store';
import { FinInput } from '@shared/components/fin-input/fin-input';

const bankFormSchema = schema<CreateBankDto>((schemaPath) => {
  required(schemaPath.name, { message: 'This field is required' });
  required(schemaPath.branch, { message: 'This field is required' });
});

@Component({
  selector: 'app-banks',
  imports: [
    CommonModule,
    ButtonModule,
    DialogModule,
    ConfirmDialogModule,
    FinInput,
    Field,
    TableModule,
  ],
  templateUrl: './banks.html',
  styleUrl: './banks.scss',
  providers: [BankStore],
})
export class Banks {
  readonly #confirmationService = inject(ConfirmationService);
  readonly #toastService = inject(ToastService);
  readonly #bankService = inject(BankService);
  readonly #bankStore = inject(BankStore);
  protected readonly visibleDialog = signal<boolean>(false);
  protected readonly mode = this.#bankStore.mode;

  readonly #bank = linkedSignal(() => this.#normalize(this.#bankStore.bankValue() ?? this.#emptyBank()));

  #emptyBank(): BankEntity {
    return {
      id: 0,
      name: '',
      branch: '',
    } as BankEntity;
  }

  protected readonly form = form(this.#bank, bankFormSchema);
  protected readonly formInvalid = computed(() => {
    return this.form().invalid() || this.form().submitting();
  });

  protected readonly banks = this.#bankStore.banksValue;

  save(): void {
    submit(this.form, async (form) => {
      const mode = this.#bankStore.mode();
      const result =
        mode === 'create'
          ? await this.#bankStore.saveBank(form().value())
          : await this.#bankStore.updateBank({
              id: this.#bankStore.selectedId(),
              bank: form().value(),
            });

      if (result.status === 'error') {
        this.#toastService.showError('Failed to save bank');
      }

      if (result.status === 'success') {
        if (mode === 'create') {
          this.#toastService.showSuccess('Bank created successfully');
        } else {
          this.#toastService.showSuccess('Bank updated successfully');
        }
        this.visibleDialog.set(false);
      }

      return null;
    });
  }

  delete(bank: BankEntity): void {
    this.#confirmationService.confirm({
      message: 'Are you sure you want to delete ' + bank.name + '?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.#bankStore.deleteBank(bank.id);
      },
    });
  }

  protected closeDialog(): void {
    this.visibleDialog.set(false);
    this.#bankStore.setCreateMode();
  }

  protected openCreateDialog(): void {
    this.visibleDialog.set(true);
    this.#bankStore.setCreateMode();
  }

  protected openEditDialog(id: number): void {
    this.#bankStore.setEditMode(id);
    this.visibleDialog.set(true);
  }

  #normalize(bank: BankEntity): CreateBankDto {
    return {
      name: bank.name,
      branch: bank.branch,
    };
  }
}
