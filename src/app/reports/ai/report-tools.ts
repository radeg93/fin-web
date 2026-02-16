import { createTool } from '@hashbrownai/angular';
import { s } from '@hashbrownai/core';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ReportsService, AggregateParams } from '@core/api/reports/services/reports';

export const queryTransactions = createTool({
  name: 'queryTransactions',
  description: `Queries the user's transaction data with aggregation.
Use groupBy=category to see spending/income per category.
Use groupBy=month to see income, expense, and net per month.
Use groupBy=type to see total income vs total expense.
Optionally filter by transactionType (income or expense) and date range.`,
  schema: s.object('Query parameters for transaction aggregation', {
    groupBy: s.enumeration('How to group results', ['category', 'month', 'type']),
    transactionType: s.enumeration('Filter by transaction type (optional)', [
      'income',
      'expense',
    ]),
    startDate: s.string('Start date in ISO format, e.g. 2025-01-01 (optional)'),
    endDate: s.string('End date in ISO format, e.g. 2026-02-15 (optional)'),
  }),
  handler: async (input) => {
    const reportsService = inject(ReportsService);

    const params: AggregateParams = {
      groupBy: input.groupBy as AggregateParams['groupBy'],
    };
    if (input.transactionType) {
      params.transactionType = input.transactionType as AggregateParams['transactionType'];
    }
    if (input.startDate) params.startDate = input.startDate;
    if (input.endDate) params.endDate = input.endDate;

    const result = await firstValueFrom(reportsService.aggregate(params));
    return result;
  },
});
