// signal-forms.config.ts
import { SignalFormsConfig } from '@angular/forms/signals';

export const signalFormsConfig: SignalFormsConfig = {
  classes: {
    valid: (state) => state.valid(),
    'p-invalid': (state) => state.invalid(),
  },
};
