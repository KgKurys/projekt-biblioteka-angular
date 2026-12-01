import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReaderAddForm } from './reader-add-form';

describe('ReaderAddForm', () => {
  let component: ReaderAddForm;
  let fixture: ComponentFixture<ReaderAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReaderAddForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReaderAddForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
