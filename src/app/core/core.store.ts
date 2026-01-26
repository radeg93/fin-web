import { signalStore, withProps, withMethods, withState, patchState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { CategoryService } from './api/category/services/category';
import { BankService } from './api/bank/services/bank';
import { ToastService } from '@shared/services/toast.service';
import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { forkJoin, pipe, switchMap } from 'rxjs';
import { CategoryEntity } from './api/category/models/category';
import { BankEntity } from './api/bank/models/bank';

interface CoreState {
  isLoaded: boolean;
  categories: CategoryEntity[];
  banks: BankEntity[];
}

export const initialState: CoreState = {
  isLoaded: false,
  categories: [],
  banks: [],
};

export const CoreStore = signalStore(
  { providedIn: 'root' },
  withDevtools('CoreStore'),

  withState(initialState),

  withProps(() => ({
    _categoryService: inject(CategoryService),
    _bankService: inject(BankService),
    _toastService: inject(ToastService),
  })),

  withMethods((store) => ({
    loadResources: rxMethod<void>(
      pipe(
        switchMap(() =>
          forkJoin({
            categories: store._categoryService.findAll(),
            banks: store._bankService.findAll(),
          }).pipe(
            tapResponse({
              next: ({ categories, banks }) => {
                patchState(store, { categories, banks, isLoaded: true });
              },
              error: () => {
                store._toastService.showError('Error loading resources!');
              },
            }),
          ),
        ),
      ),
    ),
  })),
);
