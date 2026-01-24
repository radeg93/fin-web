import { inject } from '@angular/core';
import { signalStore, withState, patchState, withMethods, withProps } from '@ngrx/signals';
import { withResource, withMutations } from '@angular-architects/ngrx-toolkit';
import { AccountService } from '@core/api/account/services/account';
import { BankService } from '@core/api/bank/services/bank';
import { AccountEntity } from '@core/api/account/models/account';

interface AccountState {
  selectedId: number;
  mode: 'create' | 'edit';
}

const initialState: AccountState = {
  selectedId: 0,
  mode: 'create',
};

export const AccountStore = signalStore(
  withState(initialState),

  withProps(() => ({
    _accountService: inject(AccountService),
    _bankService: inject(BankService),
  })),
  withResource((store) => ({
    accounts: store._accountService.findAllResource(),
    banks: store._bankService.findAllResource(),
    account: store._accountService.findResourceById(store.selectedId),
  })),

  withMutations((store) => ({
    saveAccount: store._accountService.createMutation({
      onSuccess(account: AccountEntity) {
        patchState(store, {
          selectedId: 0,
          mode: 'create',
        });
        store._accountsReload();
      },
      onError(error: unknown) {
        console.error('Error saving account:', error);
      },
    }),
    updateAccount: store._accountService.updateMutation({
      onSuccess(account: AccountEntity) {
        patchState(store, {
          selectedId: 0,
          mode: 'create',
        });
        store._accountsReload();
      },
      onError(error: unknown) {
        console.error('Error updating account:', error);
      },
    }),
    transferMoney: store._accountService.transferMoneyMutation({
      onSuccess() {
        store._accountsReload();
      },
      onError(error: unknown) {
        console.error('Error transferring money:', error);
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
