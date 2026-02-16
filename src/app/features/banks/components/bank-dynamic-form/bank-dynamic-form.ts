import { Component, computed, input, output, viewChild } from '@angular/core';
import { DynamicFormWrapper } from '@shared/components/dynamic-form-wrapper/dynamic-form-wrapper';
import {
  bankFormConfig,
  bankDialogFormConfig,
  BankFormValue,
} from '../../config/bank-form.config';

/**
 * Bank form component using the generic dynamic form wrapper.
 *
 * This demonstrates how to create entity-specific form components
 * that leverage the reusable DynamicFormWrapper.
 *
 * @example
 * ```html
 * <!-- Standalone mode with submit button -->
 * <app-bank-dynamic-form
 *   (submitted)="onCreate($event)"
 * />
 *
 * <!-- Dialog mode without submit button -->
 * <app-bank-dynamic-form
 *   [dialogMode]="true"
 *   [bank]="existingBank"
 *   (validityChange)="formValid = $event"
 * />
 * ```
 */
@Component({
  selector: 'app-bank-dynamic-form',
  standalone: true,
  imports: [DynamicFormWrapper],
  template: `
    <app-dynamic-form-wrapper
      [config]="formConfig()"
      [initialValue]="bank()"
      [loading]="loading()"
      [showCard]="showCard()"
      [title]="title()"
      [subtitle]="subtitle()"
      (formSubmit)="onFormSubmit($event)"
      (validityChange)="onValidityChange($event)"
    />
  `,
})
export class BankDynamicForm {
  /**
   * When true, uses dialog form config (without submit button).
   */
  readonly dialogMode = input<boolean>(false);

  /**
   * Initial bank data for edit mode.
   */
  readonly bank = input<Partial<BankFormValue>>();

  /**
   * Whether the form is in a loading state.
   */
  readonly loading = input<boolean>(false);

  /**
   * Whether to show the form in a card.
   */
  readonly showCard = input<boolean>(false);

  /**
   * Card title (when showCard is true).
   */
  readonly title = input<string>('');

  /**
   * Card subtitle (when showCard is true).
   */
  readonly subtitle = input<string>('');

  /**
   * Emitted when form is submitted.
   */
  readonly submitted = output<BankFormValue>();

  /**
   * Emitted when form validity changes.
   */
  readonly validityChange = output<boolean>();

  /**
   * Select appropriate form config based on mode.
   */
  readonly formConfig = computed(() =>
    this.dialogMode() ? bankDialogFormConfig : bankFormConfig
  );

  /**
   * Reference to the form wrapper for programmatic submission.
   */
  private readonly formWrapper = viewChild(DynamicFormWrapper);

  onFormSubmit(value: unknown): void {
    this.submitted.emit(value as BankFormValue);
  }

  onValidityChange(valid: boolean): void {
    this.validityChange.emit(valid);
  }

  /**
   * Programmatically trigger form submission.
   * Useful for external submit buttons (e.g., in dialogs).
   */
  submit(): void {
    this.formWrapper()?.submit();
  }
}
