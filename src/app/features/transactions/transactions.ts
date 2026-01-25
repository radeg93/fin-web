import { Component, computed, effect, inject, linkedSignal, model, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DatePipe } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TextareaModule } from 'primeng/textarea';
import { TransactionsStore } from './transactions.store';
import { CoreStore } from '@core/core.store';
import { AccountStore } from '../accounts/account.store';
import { FinInput } from '@shared/components/fin-input/fin-input';
import { FinSelect } from '@shared/components/fin-select/fin-select';
import {
  CreateTransactionDto,
  TransactionEntity,
  TransactionGroup,
} from '@core/api/transaction/models/transaction';
import { Field, form, required, submit } from '@angular/forms/signals';
import { schema } from '@angular/forms/signals';
import { ConfirmationService } from 'primeng/api';
import { ToastService } from '@shared/services/toast.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FinDatepicker } from '@shared/components/fin-datepicker/fin-datepicker';
import { TagModule } from 'primeng/tag';
import { AccordionModule } from 'primeng/accordion';
import { CardModule } from 'primeng/card';

type TransactionFormData = Omit<CreateTransactionDto, 'date'> & { date: Date | string };

const formSchema = schema<TransactionFormData>((schemaPath) => {
  required(schemaPath.categoryId, { message: 'This field is required' });
  required(schemaPath.amount, { message: 'This field is required' });
  required(schemaPath.accountId, { message: 'This field is required' });
  required(schemaPath.currency, { message: 'This field is required' });
  required(schemaPath.date, { message: 'This field is required' });
});

@Component({
  selector: 'app-transactions',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DatePipe,
    DialogModule,
    ConfirmDialogModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    TextareaModule,
    TagModule,
    AccordionModule,
    CardModule,
    Field,
    FinInput,
    FinSelect,
    FinDatepicker,
  ],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
  providers: [TransactionsStore, AccountStore],
})
export class Transactions {
  readonly #transactionsStore = inject(TransactionsStore);
  readonly #accountStore = inject(AccountStore);
  readonly #coreStore = inject(CoreStore);
  readonly #confirmationService = inject(ConfirmationService);
  readonly #toastService = inject(ToastService);

  protected transaction = linkedSignal(() =>
    this.#normalize(this.#transactionsStore.transactionValue() ?? this.#emptyTransaction())
  );

  #emptyTransaction(): TransactionEntity {
    return {
      id: 0,
      categoryId: 0,
      amount: 0,
      accountId: 0,
      currency: 'EUR',
      date: new Date().toISOString(),
      description: '',
    } as TransactionEntity;
  }
  protected readonly form = form(this.transaction, formSchema);
  protected readonly transactions = this.#transactionsStore.groupedTransactions;
  protected readonly categories = this.#coreStore.categoriesValue;
  protected readonly accounts = this.#accountStore.accountsValue;
  protected readonly currencies = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' },
  ];

  protected readonly mode = this.#transactionsStore.mode;
  protected readonly visibleDialog = model<boolean>(false);

  protected readonly incomeCategory = computed(() => {
    return (this.#coreStore.categoriesValue() ?? []).find((category) => category.type === 'income');
  });

  protected readonly formInvalid = computed(() => {
    return this.form().invalid() || this.form().submitting();
  });

  // Period filter state
  protected readonly selectedPeriod = signal<'day' | 'week' | 'month' | 'year'>('month');
  protected readonly selectedDate = signal<Date>(new Date());
  protected readonly showDatePicker = signal<boolean>(false);

  // Mobile/Desktop view
  protected readonly expandedCategories = signal<Set<number>>(new Set());

  expandedRows: { [key: string]: boolean } = {};

  constructor() {
    // Auto-update filter when period or date changes
    effect(() => {
      const period = this.selectedPeriod();
      const date = this.selectedDate();
      this.updateDateFilter(period, date);
    });
  }

  private updateDateFilter(period: 'day' | 'week' | 'month' | 'year', date: Date): void {
    let startDate: string;
    let endDate: string;

    switch (period) {
      case 'day':
        const dayStart = new Date(date);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(date);
        dayEnd.setHours(23, 59, 59, 999);
        startDate = dayStart.toISOString();
        endDate = dayEnd.toISOString();
        break;
      case 'week':
        const { start, end } = this.getWeekRange(date);
        startDate = start.toISOString();
        endDate = end.toISOString();
        break;
      case 'month':
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        monthStart.setHours(0, 0, 0, 0);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        monthEnd.setHours(23, 59, 59, 999);
        startDate = monthStart.toISOString();
        endDate = monthEnd.toISOString();
        break;
      case 'year':
        const yearStart = new Date(date.getFullYear(), 0, 1);
        yearStart.setHours(0, 0, 0, 0);
        const yearEnd = new Date(date.getFullYear(), 11, 31);
        yearEnd.setHours(23, 59, 59, 999);
        startDate = yearStart.toISOString();
        endDate = yearEnd.toISOString();
        break;
    }

    this.#transactionsStore.setDateFilter(startDate, endDate);
  }

  protected toggleCategory(categoryId: number): void {
    const expanded = this.expandedCategories();
    const newExpanded = new Set(expanded);

    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }

    this.expandedCategories.set(newExpanded);
  }

  protected isCategoryExpanded(categoryId: number): boolean {
    return this.expandedCategories().has(categoryId);
  }

  protected setPeriod(period: 'day' | 'week' | 'month' | 'year'): void {
    this.selectedPeriod.set(period);
    this.showDatePicker.set(false);
  }

  protected navigate(direction: 'prev' | 'next'): void {
    const currentDate = this.selectedDate();
    const period = this.selectedPeriod();
    const newDate = new Date(currentDate);

    switch (period) {
      case 'day':
        newDate.setDate(currentDate.getDate() + (direction === 'prev' ? -1 : 1));
        break;
      case 'week':
        newDate.setDate(currentDate.getDate() + (direction === 'prev' ? -7 : 7));
        break;
      case 'month':
        newDate.setMonth(currentDate.getMonth() + (direction === 'prev' ? -1 : 1));
        break;
      case 'year':
        newDate.setFullYear(currentDate.getFullYear() + (direction === 'prev' ? -1 : 1));
        break;
    }

    // Don't allow navigation to future periods
    if (direction === 'next' && this.isFuturePeriod(newDate, period)) {
      return;
    }

    this.selectedDate.set(newDate);
  }

  protected isNextDisabled(): boolean {
    const currentDate = this.selectedDate();
    const period = this.selectedPeriod();
    const nextDate = new Date(currentDate);

    switch (period) {
      case 'day':
        nextDate.setDate(currentDate.getDate() + 1);
        break;
      case 'week':
        nextDate.setDate(currentDate.getDate() + 7);
        break;
      case 'month':
        nextDate.setMonth(currentDate.getMonth() + 1);
        break;
      case 'year':
        nextDate.setFullYear(currentDate.getFullYear() + 1);
        break;
    }

    return this.isFuturePeriod(nextDate, period);
  }

  private isFuturePeriod(date: Date, period: 'day' | 'week' | 'month' | 'year'): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (period) {
      case 'day':
        const checkDay = new Date(date);
        checkDay.setHours(0, 0, 0, 0);
        return checkDay > today;

      case 'week':
        const { start } = this.getWeekRange(date);
        return start > today;

      case 'month':
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        return monthStart > currentMonthStart;

      case 'year':
        return date.getFullYear() > today.getFullYear();

      default:
        return false;
    }
  }

  protected getMaxDate(): Date {
    return new Date();
  }

  protected getWeekRange(date: Date): { start: Date; end: Date } {
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    const start = new Date(date);
    start.setDate(diff);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);

    return { start, end };
  }

  protected getMonthName(date: Date): string {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  protected getWeekRangeText(date: Date): string {
    const { start, end } = this.getWeekRange(date);
    const startText = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endText = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${startText} – ${endText}`;
  }

  protected getDayText(date: Date): string {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDay = new Date(date);
    selectedDay.setHours(0, 0, 0, 0);

    if (selectedDay.getTime() === today.getTime()) {
      return `Today, ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`;
    }

    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }

  protected getPeriodTitle(): string {
    const date = this.selectedDate();
    const period = this.selectedPeriod();

    switch (period) {
      case 'day':
        return this.getDayText(date);
      case 'week':
        return this.getWeekRangeText(date);
      case 'month':
        return this.getMonthName(date);
      case 'year':
        return date.getFullYear().toString();
      default:
        return '';
    }
  }

  protected onDateSelect(date: Date): void {
    this.selectedDate.set(date);
    this.showDatePicker.set(false);
  }

  protected toggleDatePicker(): void {
    this.showDatePicker.update((value) => !value);
  }

  protected getTotalAmount(): number {
    return this.transactions().reduce((sum, group) => sum + group.amount, 0);
  }

  protected getCategoryPercentage(group: TransactionGroup): number {
    const total = this.getTotalAmount();
    return total > 0 ? Math.round((group.amount / total) * 100) : 0;
  }

  protected delete(item: TransactionEntity): void {
    this.#confirmationService.confirm({
      message: 'Are you sure you want to delete this transaction ?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: async () => {
        const result = await this.#transactionsStore.deleteTransaction(item.id);
        if (result.status === 'success') {
          this.#toastService.showSuccess('Transaction deleted successfully');
        } else {
          this.#toastService.showError('Failed to delete transaction');
        }
      },
    });
  }

  save(): void {
    submit(this.form, async (form) => {
      const mode = this.#transactionsStore.mode();
      const formValue = form().value();

      // Convert Date to ISO string for API
      const transactionData: CreateTransactionDto = {
        ...formValue,
        date:
          formValue.date instanceof Date
            ? formValue.date.toISOString().split('T')[0]
            : formValue.date,
      };

      const result =
        mode === 'create'
          ? await this.#transactionsStore.saveTransaction(transactionData)
          : await this.#transactionsStore.updateTransaction({
              id: this.#transactionsStore.selectedId(),
              transaction: transactionData,
            });

      if (result.status === 'error') {
        this.#toastService.showError('Failed to save transaction');
      }

      if (result.status === 'success') {
        if (mode === 'create') {
          this.#toastService.showSuccess('Transaction created successfully');
        } else {
          this.#toastService.showSuccess('Transaction updated successfully');
        }
        this.visibleDialog.set(false);
      }

      return null;
    });
  }

  protected openCreateDialog(): void {
    this.visibleDialog.set(true);
    this.#transactionsStore.setCreateMode();
  }

  protected openEditDialog(id: number): void {
    this.#transactionsStore.setEditMode(id);
    this.visibleDialog.set(true);
  }

  protected closeDialog(): void {
    this.visibleDialog.set(false);
  }

  #normalize(transaction: TransactionEntity): TransactionFormData {
    return {
      categoryId: transaction.categoryId,
      amount: transaction.amount,
      accountId: transaction.accountId,
      currency: transaction.currency,
      date: transaction.date ? new Date(transaction.date) : new Date(),
      description: transaction.description,
    };
  }
}
