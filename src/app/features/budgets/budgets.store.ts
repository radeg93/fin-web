import { signalStore, withState, withProps, patchState, withMethods } from '@ngrx/signals';
import { withMutations, withResource, withDevtools } from '@angular-architects/ngrx-toolkit';
import { inject } from '@angular/core';
import { BudgetService } from '@core/api/budget/services/budget.service';
import { CoreStore } from '@core/core.store';
import { BudgetEntity } from '@core/api/budget/models/budget';

export interface BudgetsState {
  selectedId: number;
  mode: 'create' | 'edit' | null;
  filters: { month: number; year: number };
}

export const initialState: BudgetsState = {
  selectedId: 0,
  mode: null,
  filters: { month: new Date().getMonth() + 1, year: new Date().getFullYear() },
};

export const BudgetsStore = signalStore(
  withState(initialState),

  withDevtools('BudgetsStore'),

  withProps(() => ({
    _budgetService: inject(BudgetService),
    _coreStore: inject(CoreStore),
  })),

  withResource((store) => ({
    budgets: store._budgetService.findAllResource(store.filters),
    budget: store._budgetService.findResourceById(store.selectedId),
  })),

  withMutations((store) => ({
    saveBudget: store._budgetService.createMutation({
      onSuccess(budget: BudgetEntity) {
        patchState(store, {
          selectedId: 0,
          mode: null,
        });
        store._budgetsReload();
      },
      onError(error: unknown) {
        console.error('Error saving budget:', error);
      },
    }),
    updateBudget: store._budgetService.updateMutation({
      onSuccess(budget: BudgetEntity) {
        patchState(store, {
          selectedId: 0,
          mode: null,
        });
        store._budgetsReload();
      },
      onError(error: unknown) {
        console.error('Error updating budget:', error);
      },
    }),
    deleteBudget: store._budgetService.deleteMutation({
      onSuccess() {
        store._budgetsReload();
      },
      onError(error: unknown) {
        console.error('Error deleting budget:', error);
      },
    }),
  })),

  withMethods((store) => ({
    setCreateMode: () => {
      patchState(store, { selectedId: 0, mode: 'create' });
    },

    setEditMode: (id: number) => {
      patchState(store, { selectedId: id, mode: 'edit' });
    },

    setFilters: (month: number, year: number) => {
      patchState(store, { filters: { month, year } });
    },

    cleaFilters: () => {
      patchState(store, {
        filters: { month: new Date().getMonth(), year: new Date().getFullYear() },
      });
    },
  }))
);
