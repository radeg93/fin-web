import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavingsTrendChart } from './savings-trend-chart';

describe('SavingsTrendChart', () => {
  let component: SavingsTrendChart;
  let fixture: ComponentFixture<SavingsTrendChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavingsTrendChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SavingsTrendChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
