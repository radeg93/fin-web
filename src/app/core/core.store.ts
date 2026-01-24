import { signalStore, withProps, withMethods, withState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { CategoryService } from './api/category/services/category';
import { ToastService } from '@shared/services/toast.service';
import { withDevtools, withResource } from '@angular-architects/ngrx-toolkit';

interface CoreState {}

export const initialState: CoreState = {};

export const CoreStore = signalStore(
  { providedIn: 'root' },
  withDevtools('CoreStore'),

  withState(initialState),

  withProps(() => ({
    _categoryService: inject(CategoryService),
    _toastService: inject(ToastService),
  })),

  withResource((store) => ({
    categories: store._categoryService.findAllResource(),
  })),

  withMethods((store) => ({
    // loadCategories: rxMethod<void>(
    //   pipe(
    //     switchMap(() =>
    //       store._categoryService.findAll().pipe(
    //         tapResponse({
    //           next: (categories) => patchState(store, { categories: categories }),
    //           error: () => store._toastService.showError('Error loading categories!'),
    //         })
    //       )
    //     )
    //   )
    // ),
  })),

  withMethods((store) => ({
    // initialize: () => {
    //   console.log('initializing core store');
    //   store.loadCategories();
    // },
  }))
);
