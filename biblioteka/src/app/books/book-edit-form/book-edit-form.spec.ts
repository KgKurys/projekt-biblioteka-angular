import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookEditForm } from './book-edit-form';

describe('BookEditForm', () => {
  let component: BookEditForm;
  let fixture: ComponentFixture<BookEditForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookEditForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BookEditForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
