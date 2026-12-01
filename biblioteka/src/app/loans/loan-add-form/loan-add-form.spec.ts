import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoanAddForm } from './loan-add-form';

describe('LoanAddForm', () => {
  let component: LoanAddForm;
  let fixture: ComponentFixture<LoanAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanAddForm],
    }).compileComponents();

    fixture = TestBed.createComponent(LoanAddForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
