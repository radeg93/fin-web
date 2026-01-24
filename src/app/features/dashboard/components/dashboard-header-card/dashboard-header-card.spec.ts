import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardHeaderCard } from './dashboard-header-card';

describe('DashboardHeaderCard', () => {
  let component: DashboardHeaderCard;
  let fixture: ComponentFixture<DashboardHeaderCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardHeaderCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardHeaderCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
