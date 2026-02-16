import { Component, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { uiChatResource, RenderMessageComponent } from '@hashbrownai/angular';
import { barChart, lineChart, doughnutChart } from './ai/exposed-components';
import { queryTransactions } from './ai/report-tools';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule, ButtonModule, CardModule, RenderMessageComponent],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
  protected message = signal('');

  protected chat = uiChatResource({
    model: 'gemini-3-flash-preview',
    system: `You are a financial reporting assistant. The user will ask questions about their personal finance transactions.

Step 1: Call queryTransactions with the right groupBy parameter based on the question:
- "spending per category", "biggest expenses", "category breakdown" → groupBy=category
- "monthly", "trend", "over time", "each month", "savings trend" → groupBy=month
- "income vs expenses", "total income", "net balance" → groupBy=type

Step 2: After receiving data, display it using the RIGHT chart:
- groupBy=category returns [{label, value}] → use doughnutChart with labels=label[], values=value[]
- groupBy=month returns [{label, income, expense, net}] → use barChart with labels=label[], datasets=[{label:"Income",data:income[]},{label:"Expenses",data:expense[]}] OR use lineChart for trends with datasets=[{label:"Net Savings",data:net[]}]
- groupBy=type returns [{label, value}] → use barChart with labels=label[], datasets=[{label:"Amount",data:value[]}]

IMPORTANT: Choose the chart type that best matches the question. Do NOT always use doughnutChart.
Always include a descriptive title. Today is ${new Date().toISOString().split('T')[0]}.`,
    tools: [queryTransactions],
    components: [barChart, lineChart, doughnutChart],
  });

  protected readonly messages = linkedSignal(() => this.chat.value() ?? []);

  submit() {
    const msg = this.message().trim();
    if (!msg) return;
    this.message.set('');
    this.chat.sendMessage({ role: 'user', content: msg });
  }
}
