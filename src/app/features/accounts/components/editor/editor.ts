import {
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { FormField, form, hidden, required, schema, submit } from '@angular/forms/signals';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { AccountStore } from '../../account.store';
import { AccountEntity, CreateAccountDto } from '@core/api/account/models/account';
import { FinInput } from '@shared/components/fin-input/fin-input';
import { FinSelect } from '@shared/components/fin-select/fin-select';
import { ColorPicker } from '@shared/components/color-picker/color-picker';
import { ToastService } from '@shared/services/toast.service';

const formSchema = schema<CreateAccountDto>((schemaPath) => {
  hidden(schemaPath.bankId, (ctx) => {
    return ctx.valueOf(schemaPath.type) === 'cash';
  });
  required(schemaPath.name, { message: 'This field is required' });
  required(schemaPath.type, { message: 'This field is required' });
  required(schemaPath.balance, { message: 'This field is required' });
  required(schemaPath.currency, { message: 'This field is required' });
  required(schemaPath.color, { message: 'This field is required' });
  required(schemaPath.bankId, {
    when: (ctx) => ctx.valueOf(schemaPath.type) === 'bank',
    message: 'Please choose a bank, when account type is bank',
  });
});

@Component({
  selector: 'app-editor',
  imports: [
    CommonModule,
    FormField,
    CardModule,
    ButtonModule,
    SelectModule,
    InputTextModule,
    DialogModule,
    FinInput,
    FinSelect,
    ColorPicker,
  ],
  templateUrl: './editor.html',
  styleUrl: './editor.scss',
})
export class Editor {
  readonly visibleDialog = model<boolean>(false);
  readonly #accountStore = inject(AccountStore);
  readonly #toastService = inject(ToastService);

  account = linkedSignal(() => this.#normalize(this.#accountStore.accountValue() ?? this.#emptyAccount()));

  #emptyAccount(): AccountEntity {
    return {
      id: 0,
      name: '',
      type: 'bank',
      balance: 0,
      currency: 'EUR',
      bankId: null,
      color: '',
    } as AccountEntity;
  }

  protected readonly form = form(this.account, formSchema);
  protected readonly bankTypes = [
    { value: 'bank', label: 'Bank' },
    { value: 'cash', label: 'Cash' },
  ];
  protected readonly currencies = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' },
  ];
  protected readonly gradients = [
    {
      value: 'linear-gradient(135deg, #3b5998 0%, #5b7bc5 50%, #7a9ed9 100%)',
      label: 'Blue Ocean',
    },
    {
      value: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #9b59b6 100%)',
      label: 'Purple Dream',
    },
    {
      value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #e74c3c 100%)',
      label: 'Sunset Pink',
    },
    {
      value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 50%, #43e97b 100%)',
      label: 'Aqua Marine',
    },
    {
      value: 'linear-gradient(135deg, #fa709a 0%, #fee140 50%, #ffa500 100%)',
      label: 'Golden Sunrise',
    },
    {
      value: 'linear-gradient(135deg, #00b09b 0%, #96c93d 100%)',
      label: 'Forest Green',
    },
    {
      value: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 50%, #c44569 100%)',
      label: 'Red Velvet',
    },
    {
      value: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
      label: 'Midnight Blue',
    },
  ];

  protected readonly banks = this.#accountStore.banksValue;
  protected readonly mode = this.#accountStore.mode;

  protected readonly formInvalid = computed(() => {
    return this.form().invalid() || this.form().submitting();
  });

  save(): void {
    submit(this.form, async (form) => {
      const mode = this.#accountStore.mode();
      const result =
        mode === 'create'
          ? await this.#accountStore.saveAccount(form().value())
          : await this.#accountStore.updateAccount({
              id: this.#accountStore.selectedId(),
              account: form().value(),
            });

      if (result.status === 'error') {
        this.#toastService.showError('Failed to save account');
      }

      if (result.status === 'success') {
        if (mode === 'create') {
          this.#toastService.showSuccess('Account created successfully');
        } else {
          this.#toastService.showSuccess('Account updated successfully');
        }
      }
      this.visibleDialog.set(false);
      return null;
    });
  }

  protected closeDialog(): void {
    this.visibleDialog.set(false);
    this.#accountStore.setCreateMode();
  }

  protected resetBankId() {
    this.form.bankId().value.set(null);
    this.form.bankId().reset();
  }

  #normalize(account: AccountEntity): CreateAccountDto {
    return {
      name: account.name,
      type: account.type,
      balance: account.balance,
      currency: account.currency,
      bankId: account.bankId,
      color: account.color,
    };
  }
}
