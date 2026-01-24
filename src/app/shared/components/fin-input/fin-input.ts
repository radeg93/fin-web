import { Component, effect, input, model } from '@angular/core';
import {
  DisabledReason,
  FormValueControl,
  ValidationError,
  WithOptionalField,
} from '@angular/forms/signals';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-fin-input',
  imports: [InputTextModule, MessageModule],
  templateUrl: './fin-input.html',
  styleUrl: './fin-input.scss',
  host: {
    class: 'flex flex-col gap-2',
  },
})
export class FinInput implements FormValueControl<string | number | null> {
  readonly value = model<string | number | null>(null);
  readonly touched = model<boolean>(false);

  readonly label = input<string>();
  readonly id = input<string>();
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly hidden = input<boolean>(false);
  readonly invalid = input<boolean>(false);
  readonly errors = input<readonly WithOptionalField<ValidationError>[]>([]);
  readonly disabledReasons = input<readonly WithOptionalField<DisabledReason>[]>([]);

  protected handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;

    if (typeof this.value() === 'number') {
      const numValue = value === '' ? null : Number(value);
      this.value.set(numValue);
    } else {
      this.value.set(value);
    }
  }
}
