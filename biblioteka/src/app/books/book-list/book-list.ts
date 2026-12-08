import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book-service';

@Component({
  imports: [DatePipe],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);
  protected books = this.bookService.books;

  constructor(){
    this.bookService.load()
  }
}
