import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinSelect } from './fin-select';

describe('FinSelect', () => {
  let component: FinSelect;
  let fixture: ComponentFixture<FinSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinSelect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinSelect);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
