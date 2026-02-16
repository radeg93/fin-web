import { inject, Injectable, Type } from '@angular/core';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable, of } from 'rxjs';

export interface DialogOptions<TData = unknown> {
  header?: string;
  width?: string;
  data?: TData;
  closable?: boolean;
  modal?: boolean;
  styleClass?: string;
}

export interface DialogResult<TResult> {
  ref: DynamicDialogRef | null;
  result$: Observable<TResult | undefined>;
}

@Injectable({ providedIn: 'root' })
export class AppDialogService {
  readonly #dialogService = inject(DialogService);

  open<TResult, TData = unknown>(
    component: Type<unknown>,
    options: DialogOptions<TData> = {}
  ): DialogResult<TResult> {
    const config: DynamicDialogConfig<TData> = {
      header: options.header ?? '',
      width: options.width ?? '500px',
      data: options.data,
      closable: options.closable ?? true,
      modal: options.modal ?? true,
      styleClass: options.styleClass,
      dismissableMask: true,
    };

    const ref = this.#dialogService.open(component, config);

    if (!ref) {
      return {
        ref: null,
        result$: of(undefined),
      };
    }

    return {
      ref,
      result$: ref.onClose as Observable<TResult | undefined>,
    };
  }
}
