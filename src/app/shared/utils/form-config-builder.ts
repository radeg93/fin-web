import type { PrimeFormConfig } from '@ng-forge/dynamic-forms-primeng';

/**
 * Field definition helpers for building dynamic form configurations.
 * These utilities provide a fluent API for creating type-safe form configs.
 */

type FieldOption<T = string> = { label: string; value: T };

interface BaseFieldConfig {
  key: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  className?: string;
  col?: number;
}

interface InputFieldConfig extends BaseFieldConfig {
  value?: string;
  minLength?: number;
  maxLength?: number;
  hint?: string;
  inputType?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
}

interface SelectFieldConfig<T = unknown> extends BaseFieldConfig {
  value?: T;
  options: FieldOption<T>[];
  hint?: string;
  filter?: boolean;
  showClear?: boolean;
}

interface TextareaFieldConfig extends BaseFieldConfig {
  value?: string;
  rows?: number;
  hint?: string;
  autoResize?: boolean;
}

interface CheckboxFieldConfig extends BaseFieldConfig {
  value?: boolean;
  hint?: string;
}

interface NumberFieldConfig extends BaseFieldConfig {
  value?: number;
  min?: number;
  max?: number;
  hint?: string;
}

interface DatepickerFieldConfig extends BaseFieldConfig {
  value?: string;
  hint?: string;
  showIcon?: boolean;
  dateFormat?: string;
}

/**
 * Form field builders - create field configurations with a fluent API.
 */
export const fields = {
  /**
   * Create a text input field.
   */
  input: (config: InputFieldConfig) => ({
    type: 'input' as const,
    key: config.key,
    label: config.label,
    value: config.value ?? '',
    placeholder: config.placeholder,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    minLength: config.minLength,
    maxLength: config.maxLength,
    props: {
      hint: config.hint,
      type: config.inputType,
    },
  }),

  /**
   * Create an email input field with built-in validation.
   */
  email: (config: Omit<InputFieldConfig, 'inputType'>) => ({
    type: 'input' as const,
    key: config.key,
    label: config.label ?? 'Email',
    value: config.value ?? '',
    placeholder: config.placeholder ?? 'Enter email address',
    required: config.required,
    email: true,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      hint: config.hint,
      type: 'email' as const,
    },
  }),

  /**
   * Create a password input field.
   */
  password: (config: Omit<InputFieldConfig, 'inputType'>) => ({
    type: 'input' as const,
    key: config.key,
    label: config.label ?? 'Password',
    value: config.value ?? '',
    placeholder: config.placeholder ?? 'Enter password',
    required: config.required,
    minLength: config.minLength ?? 8,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      hint: config.hint,
      type: 'password' as const,
    },
  }),

  /**
   * Create a select dropdown field.
   */
  select: <T>(config: SelectFieldConfig<T>) => ({
    type: 'select' as const,
    key: config.key,
    label: config.label,
    value: config.value,
    options: config.options,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      hint: config.hint,
      filter: config.filter,
      showClear: config.showClear,
    },
  }),

  /**
   * Create a textarea field.
   */
  textarea: (config: TextareaFieldConfig) => ({
    type: 'textarea' as const,
    key: config.key,
    label: config.label,
    value: config.value ?? '',
    placeholder: config.placeholder,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      rows: config.rows ?? 3,
      hint: config.hint,
      autoResize: config.autoResize,
    },
  }),

  /**
   * Create a checkbox field.
   */
  checkbox: (config: CheckboxFieldConfig) => ({
    type: 'checkbox' as const,
    key: config.key,
    label: config.label,
    value: config.value ?? false,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      binary: true,
      hint: config.hint,
    },
  }),

  /**
   * Create a toggle/switch field.
   */
  toggle: (config: CheckboxFieldConfig) => ({
    type: 'toggle' as const,
    key: config.key,
    label: config.label,
    value: config.value ?? false,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      hint: config.hint,
    },
  }),

  /**
   * Create a datepicker field.
   */
  datepicker: (config: DatepickerFieldConfig) => ({
    type: 'datepicker' as const,
    key: config.key,
    label: config.label,
    value: config.value ?? '',
    placeholder: config.placeholder,
    required: config.required,
    disabled: config.disabled,
    hidden: config.hidden,
    className: config.className,
    col: config.col,
    props: {
      hint: config.hint,
      showIcon: config.showIcon ?? true,
      dateFormat: config.dateFormat,
    },
  }),

  /**
   * Create a submit button.
   */
  submit: (label: string = 'Submit', props?: { severity?: string; col?: number }) => ({
    type: 'submit' as const,
    key: 'submit',
    label,
    col: props?.col,
    props: {
      severity: props?.severity ?? 'primary',
    },
  }),

  /**
   * Create a row container for horizontal layout.
   */
  row: (key: string, children: unknown[]) => ({
    type: 'row' as const,
    key,
    fields: children,
  }),
};

/**
 * Default validation messages for forms.
 */
export const defaultValidationMessages = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  minLength: 'Must be at least {{requiredLength}} characters',
  maxLength: 'Must be at most {{requiredLength}} characters',
  min: 'Value must be at least {{min}}',
  max: 'Value must be at most {{max}}',
  pattern: 'Invalid format',
};

/**
 * Create a form configuration with sensible defaults.
 *
 * @example
 * ```typescript
 * const bankFormConfig = createFormConfig({
 *   fields: [
 *     fields.input({ key: 'name', label: 'Bank Name', required: true }),
 *     fields.input({ key: 'branch', label: 'Branch', required: true }),
 *     fields.select({
 *       key: 'type',
 *       label: 'Type',
 *       options: [{ label: 'Bank', value: 'bank' }, { label: 'Cash', value: 'cash' }],
 *     }),
 *     fields.row('actions', [fields.submit('Save Bank')]),
 *   ],
 * });
 * ```
 */
export function createFormConfig(config: {
  fields: unknown[];
  validationMessages?: Partial<typeof defaultValidationMessages>;
}): PrimeFormConfig {
  return {
    defaultValidationMessages: {
      ...defaultValidationMessages,
      ...config.validationMessages,
    },
    fields: config.fields,
  } as unknown as PrimeFormConfig;
}
