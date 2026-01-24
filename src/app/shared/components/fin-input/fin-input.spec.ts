import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinInput } from './fin-input';

describe('FinInput', () => {
  let component: FinInput;
  let fixture: ComponentFixture<FinInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
