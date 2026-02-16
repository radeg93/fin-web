// signal-forms.config.ts
import { SignalFormsConfig } from '@angular/forms/signals';

export const signalFormsConfig: SignalFormsConfig = {
  classes: {
    valid: (formField) => formField.state().valid(),
    'p-invalid': (formField) => formField.state().invalid(),
  },
};
