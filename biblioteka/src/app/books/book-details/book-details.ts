import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book-service';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-book-details',
  styleUrl: './book-details.css',
  templateUrl: './book-details.html',
})
export class BookDetails {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  private id = Number(this.route.snapshot.paramMap.get('id'));

  protected book = computed(() => this.bookService.books().find(b => b.id === this.id));
  constructor() {
    this.bookService.load();
  }
}
