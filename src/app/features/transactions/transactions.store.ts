import { TransactionEntity, TransactionGroup } from '@core/api/transaction/models/transaction';
import {
  signalStore,
  withState,
  withProps,
  patchState,
  withMethods,
  withComputed,
} from '@ngrx/signals';
import { withMutations, withResource, withDevtools } from '@angular-architects/ngrx-toolkit';

import { computed, inject } from '@angular/core';
import { TransactionService } from '@core/api/transaction/services/transaction';
import { CoreStore } from '@core/core.store';

export interface TransactionsState {
  selectedId: number;
  mode: 'create' | 'edit' | null;
  dateFilter: { startDate?: string; endDate?: string } | undefined;
}

export const initialState: TransactionsState = {
  selectedId: 0,
  mode: null,
  dateFilter: undefined,
};

export const TransactionsStore = signalStore(
  withState(initialState),

  withDevtools('TransactionsStore'),
  withProps(() => ({
    _transactionService: inject(TransactionService),
    _coreStore: inject(CoreStore),
  })),

  withResource((store) => ({
    transactions: store._transactionService.findAllResource(store.dateFilter),
    transaction: store._transactionService.findResourceById(store.selectedId),
  })),

  withComputed((store) => ({
    categoriesMap: computed(() => {
      return (store._coreStore.categoriesValue() ?? []).reduce((acc, category) => {
        acc[category.id] = category.name;
        return acc;
      }, {} as Record<number, string>);
    }),
  })),

  withComputed((store) => ({
    groupedTransactions: computed(() => {
      // Check if resources are still loading
      //   if (!store.transactions().length || store.categoriesIsLoading()) {
      //     console.log('loading...');
      //     return [];
      //   }

      const transactions = store.transactionsValue() ?? [];
      const categories = store._coreStore.categoriesValue() ?? [];
      const groupedMap = new Map<number, TransactionEntity[]>();

      transactions.forEach((transaction) => {
        const categoryId = transaction.categoryId;
        if (!groupedMap.has(categoryId)) {
          groupedMap.set(categoryId, []);
        }
        groupedMap.get(categoryId)!.push(transaction);
      });

      // Transform to TransactionGroupedEntity
      const result: TransactionGroup[] = [];

      groupedMap.forEach((categoryTransactions, categoryId) => {
        // Calculate total amount for category
        const totalAmount = categoryTransactions.reduce((sum, t) => sum + t.amount, 0);

        // Create parent grouped entity
        const groupedEntity: TransactionGroup = {
          categoryId,
          categoryName: store.categoriesMap()[categoryId] || `Category ${categoryId}`,
          amount: totalAmount,
          items: categoryTransactions,
        };

        result.push(groupedEntity);
      });

      return result;
    }),
  })),

  withMutations((store) => ({
    saveTransaction: store._transactionService.createMutation({
      onSuccess(transaction: TransactionEntity) {
        patchState(store, {
          selectedId: 0,
          mode: null,
        });
        store._transactionsReload();
      },
      onError(error: unknown) {
        console.error('Error saving account:', error);
      },
    }),
    updateTransaction: store._transactionService.updateMutation({
      onSuccess(transaction: TransactionEntity) {
        patchState(store, {
          selectedId: 0,
          mode: null,
        });
        store._transactionsReload();
      },
      onError(error: unknown) {
        console.error('Error updating transaction:', error);
      },
    }),
    deleteTransaction: store._transactionService.deleteMutation({
      onSuccess() {
        store._transactionsReload();
      },
      onError(error: unknown) {
        console.error('Error deleting transaction:', error);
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

    setDateFilter: (startDate?: string, endDate?: string) => {
      patchState(store, { dateFilter: { startDate, endDate } });
    },

    clearDateFilter: () => {
      patchState(store, { dateFilter: undefined });
    },
  }))
);
