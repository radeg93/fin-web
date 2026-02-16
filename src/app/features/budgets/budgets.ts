import { Component, computed, effect, inject, linkedSignal, model, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { ProgressBar } from 'primeng/progressbar';
import { BudgetsStore } from './budgets.store';
import { FormField, form, required, schema, submit } from '@angular/forms/signals';
import { FinSelect } from '@shared/components/fin-select/fin-select';
import { FinInput } from '@shared/components/fin-input/fin-input';
import { FinDatepicker } from '@shared/components/fin-datepicker/fin-datepicker';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { CoreStore } from '@core/core.store';
import { BudgetPerCategoryDto, CreateBudgetDto } from '@core/api/budget/models/budget';
import { ToastService } from '@shared/services/toast.service';
import { ConfirmationService } from 'primeng/api';

type BudgetFormData = Pick<CreateBudgetDto, 'categoryId' | 'amount' | 'currency'> & { date: Date };

const formSchema = schema<BudgetFormData>((schemaPath) => {
  required(schemaPath.categoryId, { message: 'This field is required' });
  required(schemaPath.amount, { message: 'This field is required' });
  required(schemaPath.date, { message: 'This field is required' });
  required(schemaPath.currency, { message: 'This field is required' });
});

@Component({
  selector: 'app-budgets',
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    ProgressBarModule,
    TagModule,
    DialogModule,
    InputTextModule,
    IconField,
    InputIcon,
    SelectModule,
    DatePickerModule,
    InputNumberModule,
    ProgressBar,
    FinSelect,
    FinInput,
    FinDatepicker,
    ConfirmDialog,
    FormField,
  ],
  templateUrl: './budgets.html',
  styleUrl: './budgets.scss',
  providers: [BudgetsStore],
})
export class Budgets {
  readonly #budgetsStore = inject(BudgetsStore);
  readonly #coreStore = inject(CoreStore);
  readonly #toastService = inject(ToastService);
  readonly #confirmationService = inject(ConfirmationService);

  readonly #formData = linkedSignal(() => this.#normalize(this.#budgetsStore.budgetValue() ?? this.#emptyBudget()));

  #emptyBudget(): BudgetPerCategoryDto {
    return {
      id: 0,
      category: { id: 0, name: '' },
      planned: 0,
      spent: 0,
      remaining: 0,
      progress: 0,
      currency: 'EUR',
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
    } as BudgetPerCategoryDto;
  }
  protected readonly form = form(this.#formData, formSchema);

  protected readonly monthFilter = signal(new Date().getMonth() + 1);
  protected readonly yearFilter = signal(new Date().getFullYear());

  protected readonly data = this.#budgetsStore.budgetsValue;
  protected readonly categories = this.#coreStore.categories;
  protected readonly currencies = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' },
  ];
  protected readonly mode = this.#budgetsStore.mode;
  protected readonly visibleDialog = model<boolean>(false);

  protected readonly monthOptions = [
    { label: 'January', value: 1 },
    { label: 'February', value: 2 },
    { label: 'March', value: 3 },
    { label: 'April', value: 4 },
    { label: 'May', value: 5 },
    { label: 'June', value: 6 },
    { label: 'July', value: 7 },
    { label: 'August', value: 8 },
    { label: 'September', value: 9 },
    { label: 'October', value: 10 },
    { label: 'November', value: 11 },
    { label: 'December', value: 12 },
  ];

  protected readonly yearOptions = computed(() => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = -5; i <= 5; i++) {
      const year = currentYear + i;
      years.push({ label: year.toString(), value: year });
    }
    return years;
  });

  protected readonly spentPercentage = computed(() => {
    const data = this.data();
    const totalPlanned = data?.totalPlanned ?? 0;
    const totalSpent = data?.totalSpent ?? 0;
    return totalPlanned === 0 ? 0 : (totalSpent / totalPlanned) * 100;
  });

  protected readonly remainingProgress = computed(() => {
    const data = this.data();
    const totalPlanned = data?.totalPlanned ?? 0;
    const totalSpent = data?.totalSpent ?? 0;
    const totalRemaining = totalPlanned - totalSpent;
    return totalPlanned === 0 ? 0 : (totalRemaining / totalPlanned) * 100;
  });

  protected readonly formInvalid = computed(() => {
    return this.form().invalid() || this.form().submitting();
  });

  constructor() {
    effect(() => {
      this.#budgetsStore.setFilters(this.monthFilter(), this.yearFilter());
    });
  }

  protected previousMonth(): void {
    const currentMonth = this.monthFilter();
    const currentYear = this.yearFilter();

    if (currentMonth === 1) {
      this.monthFilter.set(12);
      this.yearFilter.set(currentYear - 1);
    } else {
      this.monthFilter.set(currentMonth - 1);
    }
  }

  protected nextMonth(): void {
    const currentMonth = this.monthFilter();
    const currentYear = this.yearFilter();

    if (currentMonth === 12) {
      this.monthFilter.set(1);
      this.yearFilter.set(currentYear + 1);
    } else {
      this.monthFilter.set(currentMonth + 1);
    }
  }

  protected delete(id: number): void {
    this.#confirmationService.confirm({
      message: 'Are you sure you want to delete this budget ?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: async () => {
        const result = await this.#budgetsStore.deleteBudget(id);
        if (result.status === 'success') {
          this.#toastService.showSuccess('Budget deleted successfully');
        } else {
          this.#toastService.showError('Failed to delete budget');
        }
      },
    });
  }

  save(): void {
    submit(this.form, async (form) => {
      const mode = this.#budgetsStore.mode();
      const { date, ...payload } = form().value();

      // Convert Date to ISO string for API
      const transactionData: CreateBudgetDto = {
        ...payload,
        // TODO
        year: date.getFullYear(),
        month: date.getMonth() + 1,
      };

      const result =
        mode === 'create'
          ? await this.#budgetsStore.saveBudget(transactionData)
          : await this.#budgetsStore.updateBudget({
              id: this.#budgetsStore.selectedId(),
              budget: transactionData,
            });

      if (result.status === 'error') {
        this.#toastService.showError('Failed to save budget');
      }

      if (result.status === 'success') {
        if (mode === 'create') {
          this.#toastService.showSuccess('Budget created successfully');
        } else {
          this.#toastService.showSuccess('Budget updated successfully');
        }
        this.visibleDialog.set(false);
      }

      return null;
    });
  }

  protected openCreateDialog(): void {
    this.visibleDialog.set(true);
    this.#budgetsStore.setCreateMode();
  }

  protected openEditDialog(id: number): void {
    this.#budgetsStore.setEditMode(id);
    this.visibleDialog.set(true);
  }

  protected closeDialog(): void {
    this.visibleDialog.set(false);
  }

  getProgressSeverity(progress: number): 'success' | 'info' | 'warn' | 'danger' {
    if (progress >= 100) return 'danger';
    if (progress >= 80) return 'warn';
    if (progress >= 50) return 'info';
    return 'success';
  }

  #normalize(budget: BudgetPerCategoryDto): BudgetFormData {
    return {
      categoryId: budget.category.id,
      amount: budget.planned,
      currency: budget.currency,
      date: new Date(budget.year, budget.month - 1), // TODO
    };
  }
}
