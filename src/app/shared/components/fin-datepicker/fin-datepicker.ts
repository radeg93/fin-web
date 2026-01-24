import { Component, input, model } from '@angular/core';
import { FormValueControl, ValidationError, WithOptionalField } from '@angular/forms/signals';
import { DisabledReason } from '@angular/forms/signals';
import { DatePickerModule, DatePickerTypeView } from 'primeng/datepicker';
import { MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fin-datepicker',
  imports: [DatePickerModule, MessageModule, ButtonModule, FormsModule],
  templateUrl: './fin-datepicker.html',
  styleUrl: './fin-datepicker.scss',
  host: {
    class: 'flex flex-col gap-2',
  },
})
export class FinDatepicker implements FormValueControl<Date | string> {
  readonly value = model<Date | string>(new Date());
  readonly touched = model<boolean>(false);

  readonly selectionMode = input<'single' | 'multiple' | 'range' | undefined>('single');
  readonly view = input<DatePickerTypeView>('date');
  readonly dateFormat = input<string | undefined>('dd.mm.yy');

  readonly label = input<string>();
  readonly id = input<string>();
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(true);
  readonly hidden = input<boolean>(false);
  readonly invalid = input<boolean>(false);
  readonly errors = input<readonly WithOptionalField<ValidationError>[]>([]);
  readonly disabledReasons = input<readonly WithOptionalField<DisabledReason>[]>([]);
}
