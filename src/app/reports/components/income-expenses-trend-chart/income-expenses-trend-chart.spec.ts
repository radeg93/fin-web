import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncomeExpensesTrendChart } from './income-expenses-trend-chart';

describe('IncomeExpensesTrendChart', () => {
  let component: IncomeExpensesTrendChart;
  let fixture: ComponentFixture<IncomeExpensesTrendChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomeExpensesTrendChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncomeExpensesTrendChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
