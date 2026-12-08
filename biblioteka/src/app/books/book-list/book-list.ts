import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book-service';

@Component({
  imports: [],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);

  constructor(){
    this.bookService.load();
    console.log('Lista komponentu dziala')
  }
}
