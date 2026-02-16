import { Component, inject, signal, viewChild } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ButtonModule } from 'primeng/button';
import { DynamicFormWrapper } from '@shared/components/dynamic-form-wrapper/dynamic-form-wrapper';
import { bankDialogFormConfig, BankFormValue } from '../../config/bank-form.config';

export interface BankFormDialogData {
  bank?: Partial<BankFormValue>;
}

@Component({
  selector: 'app-bank-form-dialog',
  standalone: true,
  imports: [DynamicFormWrapper, ButtonModule],
  template: `
    <app-dynamic-form-wrapper
      [config]="formConfig"
      [initialValue]="initialValue"
      [loading]="saving()"
      (formSubmit)="onSubmit($event)"
      (validityChange)="formValid.set($event)"
    />

    <div class="flex gap-2 justify-end mt-6 pt-4 border-t border-surface">
      <p-button
        label="Cancel"
        severity="secondary"
        [outlined]="true"
        (onClick)="cancel()"
      />
      <p-button
        label="Save"
        icon="pi pi-check"
        [loading]="saving()"
        [disabled]="!formValid()"
        (onClick)="save()"
      />
    </div>
  `,
})
export class BankFormDialog {
  readonly #dialogRef = inject(DynamicDialogRef);
  readonly #dialogConfig = inject(DynamicDialogConfig<BankFormDialogData>);

  protected readonly formConfig = bankDialogFormConfig;
  protected readonly formValid = signal(false);
  protected readonly saving = signal(false);

  protected readonly initialValue = this.#dialogConfig.data?.bank;

  private readonly formWrapper = viewChild(DynamicFormWrapper);

  protected onSubmit(value: unknown): void {
    this.#dialogRef.close(value as BankFormValue);
  }

  protected save(): void {
    this.formWrapper()?.submit();
  }

  protected cancel(): void {
    this.#dialogRef.close(undefined);
  }
}
