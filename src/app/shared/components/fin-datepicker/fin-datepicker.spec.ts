import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinDatepicker } from './fin-datepicker';

describe('FinDatepicker', () => {
  let component: FinDatepicker;
  let fixture: ComponentFixture<FinDatepicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinDatepicker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinDatepicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
