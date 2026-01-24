import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardDoughnutChart } from './dashboard-doughnut-chart';

describe('DashboardDoughnutChart', () => {
  let component: DashboardDoughnutChart;
  let fixture: ComponentFixture<DashboardDoughnutChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardDoughnutChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardDoughnutChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
