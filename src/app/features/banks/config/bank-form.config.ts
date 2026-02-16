import type { PrimeFormConfig } from '@ng-forge/dynamic-forms-primeng';
import { BankType, Currency } from '@core/api/bank/models/bank';
import { fields, createFormConfig } from '@shared/utils/form-config-builder';

/**
 * Currency options for bank forms.
 * Can be shared across multiple forms that need currency selection.
 */
export const currencyOptions = [
  { label: 'EUR - Euro', value: 'EUR' as Currency },
  { label: 'USD - US Dollar', value: 'USD' as Currency },
  { label: 'GBP - British Pound', value: 'GBP' as Currency },
  { label: 'CHF - Swiss Franc', value: 'CHF' as Currency },
  { label: 'JPY - Japanese Yen', value: 'JPY' as Currency },
  { label: 'CAD - Canadian Dollar', value: 'CAD' as Currency },
  { label: 'AUD - Australian Dollar', value: 'AUD' as Currency },
];

/**
 * Bank type options.
 */
export const bankTypeOptions = [
  { label: 'Bank Account', value: BankType.Bank },
  { label: 'Cash', value: BankType.Cash },
];

/**
 * Common bank form fields - reusable across different form variants.
 */
const bankFormFields = [
  fields.input({
    key: 'name',
    label: 'Bank Name',
    placeholder: 'Enter bank name',
    required: true,
    minLength: 2,
    maxLength: 100,
    hint: 'The official name of the bank',
  }),
  fields.input({
    key: 'branch',
    label: 'Branch',
    placeholder: 'Enter branch name or code',
    required: true,
    minLength: 2,
    maxLength: 50,
    hint: 'Branch name or identifier',
  }),
  fields.select({
    key: 'type',
    label: 'Account Type',
    value: BankType.Bank,
    options: bankTypeOptions,
    hint: 'Select the type of account',
  }),
  fields.select({
    key: 'currency',
    label: 'Currency',
    value: 'EUR' as Currency,
    options: currencyOptions,
    filter: true,
    hint: 'Primary currency for this account',
  }),
  fields.textarea({
    key: 'notes',
    label: 'Notes',
    placeholder: 'Additional notes about this bank account',
    rows: 3,
    hint: 'Optional notes or description',
  }),
  fields.checkbox({
    key: 'isActive',
    label: 'Active Account',
    value: true,
    hint: 'Uncheck to deactivate the account',
  }),
];

/**
 * Bank form configuration with submit button - for standalone forms.
 */
export const bankFormConfig = createFormConfig({
  fields: [...bankFormFields, fields.row('actions', [fields.submit('Save Bank')])],
});

/**
 * Bank form configuration for dialogs - without submit button.
 * Use the dialog's footer for submit/cancel buttons.
 */
export const bankDialogFormConfig = createFormConfig({
  fields: bankFormFields,
});

/**
 * Type inference for bank form values.
 */
export type BankFormValue = {
  name: string;
  branch: string;
  type: BankType;
  currency: Currency;
  notes: string;
  isActive: boolean;
};
