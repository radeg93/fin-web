import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  DisabledReason,
  FormValueControl,
  ValidationError,
  WithOptionalField,
} from '@angular/forms/signals';
import { SelectModule } from 'primeng/select';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-fin-select',
  imports: [FormsModule, SelectModule, MessageModule],
  templateUrl: './fin-select.html',
  styleUrl: './fin-select.scss',
  host: {
    class: 'flex flex-col gap-2',
  },
})
export class FinSelect<T = any> implements FormValueControl<T> {
  readonly value = model<T>(null as T);
  readonly touched = model<boolean>(false);

  readonly label = input<string>();
  readonly id = input<string>();
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly hidden = input<boolean>(false);
  readonly invalid = input<boolean>(false);
  readonly errors = input<readonly WithOptionalField<ValidationError>[]>([]);
  readonly disabledReasons = input<readonly WithOptionalField<DisabledReason>[]>([]);

  // Select-specific inputs
  readonly options = input<any[]>([]);
  readonly optionLabel = input<string>();
  readonly optionValue = input<string>();
  readonly placeholder = input<string>('Select an option');
}
