import { Component, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicForm } from '@ng-forge/dynamic-forms';
import type { PrimeFormConfig } from '@ng-forge/dynamic-forms-primeng';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

/**
 * Generic Dynamic Form Wrapper Component
 *
 * A reusable wrapper around ng-forge DynamicForm that provides:
 * - Type-safe form configuration
 * - Create/Edit mode handling
 * - Loading states
 * - Consistent styling
 *
 * @example
 * ```html
 * <app-dynamic-form-wrapper
 *   [config]="bankFormConfig"
 *   [initialValue]="existingBank"
 *   [loading]="saving()"
 *   [title]="isEdit ? 'Edit Bank' : 'Create Bank'"
 *   (formSubmit)="onSave($event)"
 * />
 * ```
 */
@Component({
  selector: 'app-dynamic-form-wrapper',
  standalone: true,
  imports: [CommonModule, DynamicForm, CardModule, ProgressSpinnerModule],
  template: `
    <div class="dynamic-form-wrapper" [class.loading]="loading()">
      @if (showCard()) {
        <p-card [header]="title()" [subheader]="subtitle()">
          <ng-container *ngTemplateOutlet="formTemplate" />
        </p-card>
      } @else {
        <ng-container *ngTemplateOutlet="formTemplate" />
      }

      <ng-template #formTemplate>
        @if (loading()) {
          <div class="loading-overlay">
            <p-progressSpinner strokeWidth="4" />
          </div>
        }
        <form
          #formElement
          [dynamic-form]="$any(config())"
          [value]="initialValue()"
          (submitted)="onSubmit($event)"
          (validityChange)="onValidityChange($event)"
        ></form>
      </ng-template>
    </div>
  `,
  styles: `
    .dynamic-form-wrapper {
      position: relative;

      &.loading {
        pointer-events: none;
        opacity: 0.7;
      }
    }

    .loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.5);
      z-index: 10;
    }

    :host ::ng-deep {
      .df-field {
        margin-bottom: 1rem;
      }

      .df-row {
        display: flex;
        gap: 1rem;
        margin-top: 1.5rem;
      }

      .p-card-content {
        padding-top: 0;
      }
    }
  `,
})
export class DynamicFormWrapper {
  /**
   * The form configuration object.
   * Use `as const satisfies PrimeFormConfig` for full type inference.
   */
  readonly config = input.required<PrimeFormConfig>();

  /**
   * Initial values for edit mode.
   * When provided, form fields will be pre-populated.
   */
  readonly initialValue = input<Record<string, unknown>>();

  /**
   * Whether the form is in a loading state (e.g., during save).
   */
  readonly loading = input<boolean>(false);

  /**
   * Optional title displayed above the form (requires showCard=true).
   */
  readonly title = input<string>('');

  /**
   * Optional subtitle displayed below the title.
   */
  readonly subtitle = input<string>('');

  /**
   * Whether to wrap the form in a PrimeNG Card.
   */
  readonly showCard = input<boolean>(false);

  /**
   * Emitted when the form is submitted with valid data.
   * The value type depends on your form configuration.
   */
  readonly formSubmit = output<unknown>();

  /**
   * Emitted when form validity changes.
   */
  readonly validityChange = output<boolean>();

  /**
   * Internal form validity state.
   */
  protected readonly isValid = signal<boolean>(false);

  /**
   * Reference to the form element for programmatic submission.
   */
  private readonly formRef = viewChild<ElementRef<HTMLFormElement>>('formElement');

  onSubmit(value: unknown): void {
    this.formSubmit.emit(value);
  }

  onValidityChange(valid: boolean): void {
    this.isValid.set(valid);
    this.validityChange.emit(valid);
  }

  /**
   * Programmatically trigger form submission.
   * Useful for external submit buttons (e.g., in dialogs).
   */
  submit(): void {
    const form = this.formRef()?.nativeElement;
    if (form) {
      form.requestSubmit();
    }
  }
}
