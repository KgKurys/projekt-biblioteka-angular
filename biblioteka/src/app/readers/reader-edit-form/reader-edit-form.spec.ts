import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReaderEditForm } from './reader-edit-form';

describe('ReaderEditForm', () => {
  let component: ReaderEditForm;
  let fixture: ComponentFixture<ReaderEditForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReaderEditForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReaderEditForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
