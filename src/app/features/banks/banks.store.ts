import { inject } from '@angular/core';
import { signalStore, withState, patchState, withMethods, withProps } from '@ngrx/signals';
import { withResource, withMutations } from '@angular-architects/ngrx-toolkit';
import { BankService } from '@core/api/bank/services/bank';
import { BankEntity } from '@core/api/bank/models/bank';

interface BankState {
  selectedId: number;
  mode: 'create' | 'edit';
}

const initialState: BankState = {
  selectedId: 0,
  mode: 'create',
};

export const BankStore = signalStore(
  withState(initialState),

  withProps(() => ({
    _bankService: inject(BankService),
  })),
  withResource((store) => ({
    banks: store._bankService.findAllResource(),
    bank: store._bankService.findResourceById(store.selectedId),
  })),

  withMutations((store) => ({
    saveBank: store._bankService.createMutation({
      onSuccess(bank: BankEntity) {
        patchState(store, {
          selectedId: 0,
          mode: 'create',
        });
        store._banksReload();
      },
      onError(error: unknown) {
        console.error('Error saving account:', error);
      },
    }),
    updateBank: store._bankService.updateMutation({
      onSuccess(bank: BankEntity) {
        patchState(store, {
          selectedId: 0,
          mode: 'create',
        });
        store._banksReload();
      },
      onError(error: unknown) {
        console.error('Error updating bank:', error);
      },
    }),
    deleteBank: store._bankService.deleteMutation({
      onSuccess() {
        store._banksReload();
      },
      onError(error: unknown) {
        console.error('Error deleting bank:', error);
      },
    }),
  })),

  withMethods((store) => ({
    setCreateMode: () => {
      patchState(store, {
        selectedId: 0,
        mode: 'create',
      });
    },
    setEditMode: (id: number) => {
      patchState(store, {
        selectedId: id,
        mode: 'edit',
      });
    },
  }))
);
