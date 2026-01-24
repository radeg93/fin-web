import { Component, input, model, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-color-picker',
  imports: [],
  templateUrl: './color-picker.html',
  styleUrl: './color-picker.scss',
  host: {
    class: 'flex gap-2 flex-wrap',
  },
})
export class ColorPicker implements FormValueControl<string | null> {
  colors = signal<{ value: string; label: string }[]>([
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
    { value: 'linear-gradient(135deg, #00b09b 0%, #96c93d 100%)', label: 'Forest Green' },
    { value: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)', label: 'Midnight Blue' },
  ]);
  readonly value = model<string | null>(null);
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);

  protected isSelected(color: string): boolean {
    return this.value() === color;
  }
}
